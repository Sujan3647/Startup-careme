import React from 'react';

/**
 * SkeletonCard — Reusable skeleton loading placeholder.
 *
 * @param {'card'|'category'} variant
 *   - 'card'     → Tall skeleton for doctor cards (default)
 *   - 'category' → Short skeleton for category tiles
 * @param {number} count — Number of skeletons to render
 */
function SkeletonCard({ variant = 'card', count = 6 }) {
    const heightClass =
        variant === 'category'
            ? 'h-[100px] sm:h-[120px]'
            : 'h-[220px]';

    return (
        <>
            {Array.from({ length: count }).map((_, index) => (
                <div
                    key={index}
                    className={`bg-slate-200 w-full rounded-lg animate-pulse ${heightClass}`}
                />
            ))}
        </>
    );
}

export default SkeletonCard;
