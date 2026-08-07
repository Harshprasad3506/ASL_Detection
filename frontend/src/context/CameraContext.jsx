import React, { createContext, useContext, useState, useRef, useEffect, useCallback } from 'react';
import apiService from '../services/api';
import { useApp } from './AppContext';

const CameraContext = createContext();

export const CameraProvider = ({ children }) => {
  const { addPredictionToHistory, fpsLimit } = useApp();

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const animFrameId = useRef(null);
  const isLoopActive = useRef(false);
  // CRITICAL FIX: Use ref instead of state to avoid stale closure in rAF loop
  const isProcessingFrame = useRef(false);

  const [isCameraActive, setIsCameraActive] = useState(false);
  const [devices, setDevices] = useState([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState('');
  const [cameraError, setCameraError] = useState(null);

  // Prediction state
  const [currentPrediction, setCurrentPrediction] = useState(null);
  const [fps, setFps] = useState(0);
  const [latencyMs, setLatencyMs] = useState(0);

  // Get list of video input devices
  const getCameraDevices = useCallback(async () => {
    try {
      const allDevices = await navigator.mediaDevices.enumerateDevices();
      const videoInputs = allDevices.filter((d) => d.kind === 'videoinput');
      setDevices(videoInputs);
      if (videoInputs.length > 0 && !selectedDeviceId) {
        setSelectedDeviceId(videoInputs[0].deviceId);
      }
    } catch (err) {
      console.warn('[Camera] Could not list media devices:', err);
    }
  }, [selectedDeviceId]);

  useEffect(() => {
    getCameraDevices();
  }, [getCameraDevices]);

  // Start Camera Stream
  const startCamera = async (deviceId = selectedDeviceId) => {
    setCameraError(null);
    console.log('[Camera] Starting camera stream...', { deviceId });
    try {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks();
        tracks.forEach((t) => t.stop());
      }

      const constraints = {
        video: deviceId
          ? { deviceId: { exact: deviceId }, width: { ideal: 640 }, height: { ideal: 480 } }
          : { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      console.log('[Camera] Stream acquired, attaching to video element...');
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.onloadedmetadata = () => {
          videoRef.current.play();
          setIsCameraActive(true);
          console.log('[Camera] Video playing, starting frame processing loop...');
          startFrameProcessingLoop();
        };
      }
    } catch (err) {
      console.error('[Camera] Access error:', err);
      setCameraError('Failed to access webcam. Please check browser permissions.');
      setIsCameraActive(false);
    }
  };

  // Stop Camera Stream
  const stopCamera = useCallback(() => {
    console.log('[Camera] Stopping camera stream...');
    isLoopActive.current = false;
    if (animFrameId.current) {
      cancelAnimationFrame(animFrameId.current);
    }

    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
    setIsCameraActive(false);
    setCurrentPrediction(null);
    isProcessingFrame.current = false;
  }, []);

  // Frame Processing Loop - FIXED: uses refs to avoid stale closures
  const startFrameProcessingLoop = () => {
    isLoopActive.current = true;
    isProcessingFrame.current = false;
    let lastSentTime = performance.now();
    // Use fpsLimit from settings; default 10 FPS
    const FRAME_INTERVAL_MS = 1000 / (fpsLimit || 10);

    const processLoop = async () => {
      if (!isLoopActive.current) {
        console.log('[Camera] Loop stopped.');
        return;
      }

      const now = performance.now();
      const elapsed = now - lastSentTime;

      // FIXED: Read from ref (not state) - always current value, no stale closure
      if (
        elapsed >= FRAME_INTERVAL_MS &&
        !isProcessingFrame.current &&
        videoRef.current &&
        videoRef.current.readyState === 4 &&
        canvasRef.current
      ) {
        isProcessingFrame.current = true;
        lastSentTime = now;
        const startTime = performance.now();

        try {
          const video = videoRef.current;
          const canvas = canvasRef.current;
          canvas.width = 160;
          canvas.height = 160;

          const ctx = canvas.getContext('2d');
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

          const base64Data = canvas.toDataURL('image/jpeg', 0.85);
          console.log(`[Camera] Sending frame to API... (${base64Data.length} chars)`);

          // Call API
          const response = await apiService.predictFrame(base64Data);

          const endTime = performance.now();
          const latency = Math.round(endTime - startTime);

          console.log(`[Camera] Response received:`, {
            label: response.predicted_label,
            stable: response.stable_label,
            confidence: response.confidence,
            fps: response.fps,
            latency,
          });

          setLatencyMs(latency);
          if (response.fps !== undefined) setFps(response.fps);
          setCurrentPrediction(response);

          if (response.is_stable && response.stable_label && response.stable_label !== 'nothing') {
            addPredictionToHistory({
              label: response.stable_label,
              confidence: response.confidence,
              confidencePercentage: `${(response.confidence * 100).toFixed(1)}%`,
              source: 'Live Camera',
            });
          }
        } catch (err) {
          console.error('[Camera] Frame API error:', err.message || err);
        } finally {
          isProcessingFrame.current = false;
        }
      }

      // Schedule next iteration
      animFrameId.current = requestAnimationFrame(processLoop);
    };

    animFrameId.current = requestAnimationFrame(processLoop);
  };

  // Switch camera device
  const switchCamera = (deviceId) => {
    setSelectedDeviceId(deviceId);
    if (isCameraActive) {
      startCamera(deviceId);
    }
  };

  // Take Snapshot
  const captureSnapshot = () => {
    if (!videoRef.current || !canvasRef.current) return null;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg');
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  return (
    <CameraContext.Provider
      value={{
        videoRef,
        canvasRef,
        isCameraActive,
        startCamera,
        stopCamera,
        switchCamera,
        captureSnapshot,
        devices,
        selectedDeviceId,
        cameraError,
        currentPrediction,
        fps,
        latencyMs,
      }}
    >
      {children}
    </CameraContext.Provider>
  );
};

export const useCamera = () => useContext(CameraContext);
