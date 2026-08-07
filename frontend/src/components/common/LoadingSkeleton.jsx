import React from 'react';

export const LoadingSkeleton = ({ className = '' }) => {
  return (
    <div
      className={`animate-pulse bg-slate-800/60 rounded-xl border border-slate-700/40 ${className}`}
    />
  );
};

export default LoadingSkeleton;
