import React from 'react';

/**
 * Skeleton loading placeholders.
 * Usage: <Skeleton className="w-40 h-4" />
 * Usage: <Skeleton.Card lines={3} />
 */
const SkeletonBase = ({ className = '' }) => (
  <div className={`skeleton ${className}`} aria-hidden="true" />
);

const SkeletonText = ({ lines = 3, className = '' }) => (
  <div className={`space-y-2 ${className}`} aria-hidden="true">
    {Array.from({ length: lines }).map((_, i) => (
      <div
        key={i}
        className={`skeleton h-3 rounded-full ${i === lines - 1 ? 'w-3/4' : 'w-full'}`}
      />
    ))}
  </div>
);

const SkeletonCard = ({ className = '' }) => (
  <div className={`glass-card rounded-2xl p-6 space-y-4 border border-slate-800/60 ${className}`} aria-hidden="true">
    <div className="flex items-center gap-3">
      <div className="skeleton w-10 h-10 rounded-xl shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="skeleton h-3 w-1/2 rounded-full" />
        <div className="skeleton h-2 w-1/3 rounded-full" />
      </div>
    </div>
    <SkeletonText lines={3} />
  </div>
);

const SkeletonAvatar = ({ size = 'md' }) => {
  const sizes = { sm: 'w-8 h-8', md: 'w-12 h-12', lg: 'w-16 h-16' };
  return <div className={`skeleton rounded-full ${sizes[size] || sizes.md}`} aria-hidden="true" />;
};

const SkeletonButton = ({ className = '' }) => (
  <div className={`skeleton h-9 w-28 rounded-xl ${className}`} aria-hidden="true" />
);

const Skeleton = Object.assign(SkeletonBase, {
  Text: SkeletonText,
  Card: SkeletonCard,
  Avatar: SkeletonAvatar,
  Button: SkeletonButton,
});

export default Skeleton;
