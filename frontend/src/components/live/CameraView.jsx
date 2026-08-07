import React from 'react';
import { Camera, CameraOff, RefreshCw, Camera as SnapIcon, Maximize2, Activity, Zap, Layers } from 'lucide-react';
import { useCamera } from '../../context/CameraContext';
import Button from '../common/Button';
import Badge from '../common/Badge';

export const CameraView = ({ onSnapshot }) => {
  const {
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
    fps,
    latencyMs,
    currentPrediction,
  } = useCamera();

  const handleTakeSnapshot = () => {
    const dataUrl = captureSnapshot();
    if (dataUrl && onSnapshot) {
      onSnapshot(dataUrl);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="relative w-full glass-card rounded-2xl p-4 sm:p-6 overflow-hidden border border-slate-800">
      {/* Hidden Canvas for Frame Processing */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Video Viewport Container */}
      <div className="relative w-full aspect-video bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-inner flex items-center justify-center group">
        {/* Video Element */}
        <video
          ref={videoRef}
          playsInline
          muted
          className={`w-full h-full object-cover transform -scale-x-100 transition-opacity duration-300 ${
            isCameraActive ? 'opacity-100' : 'opacity-0 hidden'
          }`}
        />

        {/* Camera Off / Standby Overlay */}
        {!isCameraActive && (
          <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-500 shadow-xl">
              <CameraOff className="w-8 h-8 text-slate-400" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-200">Camera Feed Offline</h4>
              <p className="text-xs text-slate-400 max-w-sm mt-1">
                Click "Start Camera" to initialize the webcam stream for real-time ASL sign gesture classification.
              </p>
            </div>
            <Button variant="primary" icon={Camera} onClick={() => startCamera()}>
              Start Webcam Stream
            </Button>
            {cameraError && <p className="text-xs text-rose-400 font-semibold">{cameraError}</p>}
          </div>
        )}

        {/* Live HUD Overlays (when camera is active) */}
        {isCameraActive && (
          <>
            {/* Top Left HUD: Status Badge */}
            <div className="absolute top-4 left-4 flex items-center gap-2 z-10">
              <Badge variant="success">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                LIVE STREAM
              </Badge>
              {currentPrediction?.is_stable && (
                <Badge variant="info">DEBOUNCED STABLE</Badge>
              )}
            </div>

            {/* Top Right HUD: FPS & Latency */}
            <div className="absolute top-4 right-4 flex items-center gap-2 z-10 bg-slate-950/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-slate-800/80 text-xs font-mono">
              <span className="text-emerald-400 flex items-center gap-1 font-bold">
                <Zap className="w-3.5 h-3.5" /> {fps} FPS
              </span>
              <span className="text-slate-600">|</span>
              <span className="text-cyan-400 flex items-center gap-1">
                <Activity className="w-3.5 h-3.5" /> {latencyMs} ms
              </span>
            </div>

            {/* Bottom Right Controls overlay */}
            <div className="absolute bottom-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <button
                onClick={toggleFullscreen}
                className="p-2 rounded-xl bg-slate-900/80 backdrop-blur-md text-slate-200 hover:text-white hover:bg-slate-800 border border-slate-700/50"
                title="Fullscreen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Control Bar Below Video */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
        <div className="flex items-center gap-2">
          {isCameraActive ? (
            <Button variant="danger" icon={CameraOff} size="sm" onClick={stopCamera}>
              Stop Camera
            </Button>
          ) : (
            <Button variant="primary" icon={Camera} size="sm" onClick={() => startCamera()}>
              Start Camera
            </Button>
          )}

          {isCameraActive && (
            <Button variant="secondary" icon={SnapIcon} size="sm" onClick={handleTakeSnapshot}>
              Snapshot
            </Button>
          )}
        </div>

        {/* Camera Device Switcher */}
        {devices.length > 1 && (
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 hidden sm:inline">Camera:</span>
            <select
              value={selectedDeviceId}
              onChange={(e) => switchCamera(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-slate-200 text-xs rounded-xl px-3 py-1.5 focus:outline-none focus:ring-1 focus:ring-brand-500"
            >
              {devices.map((d, i) => (
                <option key={d.deviceId} value={d.deviceId}>
                  {d.label || `Camera ${i + 1}`}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>
    </div>
  );
};

export default CameraView;
