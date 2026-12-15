/**
 * Builds responsive srcSet variants for Unsplash and Pexels URLs that use `&w=` / `?w=`.
 */
function buildResponsiveSrcSet(src, widths) {
  if (!src || !/([?&])w=\d+/.test(src)) return undefined;
  return widths
    .map((width) => `${src.replace(/([?&])w=\d+/, `$1w=${width}`)} ${width}w`)
    .join(', ');
}

/**
 * Reusable responsive luxury photography component.
 * Provides responsive srcSet sizing, consistent warm editorial grading,
 * object positioning, and priority/lazy loading hints.
 */
export function OptimizedImage({
  src,
  alt,
  className = '',
  objectPosition = 'object-center',
  priority = false,
  sizes,
}) {
  const srcSet = buildResponsiveSrcSet(src, [480, 760, 960]);
  const resolvedSizes =
    sizes ||
    (priority
      ? '(max-width: 1023px) 100vw, 55vw'
      : '(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 34vw');

  return (
    <div className="relative w-full h-full bg-[#E8DFD1] overflow-hidden">
      <img
        src={src}
        srcSet={srcSet}
        sizes={srcSet ? resolvedSizes : undefined}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        className={`w-full h-full object-cover ${objectPosition} saturate-[0.94] contrast-[1.02] ${className}`}
      />
      {/* Delicate warm ambient wash for cohesive editorial tone */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#76563E]/[0.04] mix-blend-multiply"
      />
    </div>
  );
}
