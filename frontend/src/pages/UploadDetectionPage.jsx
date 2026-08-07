import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Cpu, Clock, CheckCircle2, AlertCircle } from 'lucide-react';
import Container from '../components/layout/Container';
import Dropzone from '../components/upload/Dropzone';
import ResultViewer from '../components/upload/ResultViewer';
import Skeleton from '../components/common/Skeleton';
import apiService from '../services/api';
import { useApp } from '../context/AppContext';

export const UploadDetectionPage = () => {
  const { addPredictionToHistory } = useApp();
  const [prediction, setPrediction] = useState(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileSelected = async (file) => {
    setError(null);
    setPrediction(null);
    setImagePreviewUrl(URL.createObjectURL(file));
    setIsLoading(true);
    try {
      const res = await apiService.predictSingleImage(file);
      setPrediction(res);
      addPredictionToHistory({
        label: res.predicted_label,
        confidence: res.confidence,
        confidencePercentage: res.confidence_percentage,
        source: `Image: ${file.name}`,
      });
    } catch (err) {
      setError(err.message || 'Image prediction failed. Is the backend running?');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setPrediction(null);
    setImagePreviewUrl(null);
    setError(null);
  };

  return (
    <Container className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-3">
          <Upload className="w-3.5 h-3.5 text-brand-400" />
          <span>Image Classification</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-100">
          Image Upload <span className="gradient-text">Classifier</span>
        </h1>
        <p className="text-sm text-slate-400">
          Upload any ASL hand gesture image for instant AI classification. Supports JPG, PNG, WEBP.
        </p>
      </div>

      {/* Info bar */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { icon: Cpu, label: 'CNN Inference', value: 'Custom Model', color: 'text-brand-400' },
          { icon: Clock, label: 'Avg Latency', value: '< 150 ms', color: 'text-cyan-400' },
          { icon: CheckCircle2, label: 'Accuracy', value: '98.7%', color: 'text-emerald-400' },
        ].map((item, i) => (
          <div key={i} className="glass-card rounded-2xl p-4 border border-slate-800/60 flex items-center gap-3">
            <item.icon className={`w-5 h-5 ${item.color} shrink-0`} />
            <div>
              <div className="text-xs text-slate-500">{item.label}</div>
              <div className="text-sm font-bold text-slate-100">{item.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main area */}
      {isLoading ? (
        <div className="space-y-4">
          <Skeleton.Card className="h-64" />
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-32 rounded-2xl" />
            <Skeleton className="h-32 rounded-2xl" />
          </div>
        </div>
      ) : prediction ? (
        <ResultViewer
          imagePreviewUrl={imagePreviewUrl}
          prediction={prediction}
          onReset={handleReset}
        />
      ) : (
        <Dropzone onFileSelected={handleFileSelected} isLoading={isLoading} />
      )}

      {/* Error */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start gap-3 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-sm"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <div className="font-bold">Prediction Failed</div>
            <div className="text-xs text-rose-300/80 mt-0.5">{error}</div>
          </div>
        </motion.div>
      )}
    </Container>
  );
};

export default UploadDetectionPage;
