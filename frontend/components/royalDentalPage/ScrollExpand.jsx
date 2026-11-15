'use client';

import { useCallback, useEffect, useRef } from 'react';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
};

const ScrollExpand = ({
  src = '',
  mediaType = 'image',
  poster = '',
  alt = '',
  title = '',
  header,
  startWidth = 42,
  startHeight, // Intercepts the old prop to prevent Next.js DOM errors
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.35,
  titleZoom = 2.5,
  scrollDistance = 1.2,
  holdDistance = 0.35,
  smoothing = 0.1,
  useWindowScroll = false,
  enabled = true,
  className = '',
  style,
  ...rest
}) => {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const mediaRef = useRef(null);
  const titleRef = useRef(null);
  
  const baseTitleSizeRef = useRef(64);

  const propsRef = useRef({});
  propsRef.current = {
    startWidth,
    startRadius,
    endRadius,
    mediaZoom,
    titleZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    useWindowScroll,
    enabled
  };

  const applyProgress = useCallback(p => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame || !media) return;
    const c = propsRef.current;

    const imageE = smoothstep(0, 0.65, p);
    const textE = smoothstep(0, 1, p);

    const stageW = c.stageW || 1;
    const stageH = c.stageH || 1;
    const startSizePx = c.startSizePx || 100;

    // Calculate pixel insets for the clip-path
    // At progress 0: it shrinks down to startSizePx
    // At progress 1: inset is 0px (full screen)
    const currentInsetX = ((stageW - startSizePx) / 2) * (1 - imageE);
    const currentInsetY = ((stageH - startSizePx) / 2) * (1 - imageE);

    // Prevent negative insets
    const ix = Math.max(0, currentInsetX);
    const iy = Math.max(0, currentInsetY);

    const r = c.startRadius + (c.endRadius - c.startRadius) * imageE;
    
    // Apply pixel-based clip-path
    frame.style.clipPath = `inset(${iy}px ${ix}px ${iy}px ${ix}px round ${r}px)`;

    // Apply media zoom
    media.style.transform = `scale(${c.mediaZoom + (1 - c.mediaZoom) * imageE})`;

    // Apply crisp font-scaling
    if (titleRef.current) {
      const currentFontSize = baseTitleSizeRef.current * (1 + (c.titleZoom - 1) * textE);
      titleRef.current.style.fontSize = `${currentFontSize}px`;
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!root || !track || !stage) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    let current = 0;
    let target = 0;
    let stageH = 0;
    let running = false;

    const measure = () => {
      const c = propsRef.current;
      stageH = c.useWindowScroll ? window.innerHeight : root.clientHeight;
      if (stageH <= 0) return;
      
      const stageW = root.clientWidth || window.innerWidth;
      
      // Save dimensions to ref
      c.stageW = stageW;
      c.stageH = stageH;

      // DETECT MOBILE (Portrait Mode)
      const isPortrait = stageH > stageW;
      
      // If on mobile, 42% is too tiny. Bump the initial width up to 65%.
      const activeStartWidth = isPortrait ? Math.max(c.startWidth, 65) : c.startWidth;
      c.startSizePx = stageW * (activeStartWidth / 100);

      stage.style.height = `${stageH}px`;
      track.style.height = `${stageH * (1 + Math.max(0, c.scrollDistance) + Math.max(0, c.holdDistance))}px`;

      // Adjust the starting text size to look better on phones too
      baseTitleSizeRef.current = isPortrait 
        ? clamp(stageW * 0.1, 28, 64) 
        : clamp(stageW * 0.075, 20, 84);
    };

    const readProgress = () => {
      const c = propsRef.current;
      if (!c.enabled) return 1;
      const span = stageH * Math.max(0.01, c.scrollDistance);
      if (c.useWindowScroll) {
        const top = track.getBoundingClientRect().top;
        return clamp(-top / span, 0, 1);
      }
      return clamp(root.scrollTop / span, 0, 1);
    };

    const tick = () => {
      const c = propsRef.current;
      const k = c.smoothing <= 0 ? 1 : 1 - Math.exp(-1 / (60 * c.smoothing));
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.0004) {
        current = target;
        running = false;
      }
      applyProgress(current);
      raf = running ? requestAnimationFrame(tick) : 0;
    };

    const kick = () => {
      if (running) return;
      running = true;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = readProgress();
      if (propsRef.current.smoothing <= 0 || reduceMotion) {
        current = target;
        applyProgress(current);
        return;
      }
      kick();
    };

    const onResize = () => {
      measure();
      target = readProgress();
      current = target;
      applyProgress(current);
    };

    measure();
    target = readProgress();
    current = target;
    applyProgress(current);

    const scroller = useWindowScroll ? window : root;
    scroller.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(root);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      scroller.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      ro.disconnect();
    };
  }, [applyProgress, useWindowScroll]);

  const media =
    mediaType === 'video' ? (
      <video
        ref={mediaRef}
        className="absolute inset-0 w-full h-full object-cover origin-center select-none will-change-transform"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
      />
    ) : (
      <img
        ref={mediaRef}
        className="absolute inset-0 w-full h-full object-cover origin-center select-none will-change-transform"
        src={src}
        alt={alt}
        draggable={false}
      />
    );

  return (
    <div
      ref={rootRef}
      className={`relative w-full h-full ${useWindowScroll ? '' : 'overflow-y-auto overflow-x-hidden overscroll-contain scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden'} ${className}`.trim()}
      style={style}
      {...rest}
    >
      <div ref={trackRef} className="relative w-full">
        <div ref={stageRef} className="sticky top-0 w-full flex flex-col overflow-hidden">
          
          {header && (
            <div className="relative w-full z-50 pointer-events-auto shrink-0">
              {header}
            </div>
          )}

          <div className="relative w-full flex-1 overflow-hidden">
            <div
              ref={frameRef}
              className="absolute inset-0 will-change-[clip-path]"
            >
              {media}
            </div>
            {title ? (
              <div
                ref={titleRef}
                className="absolute inset-0 flex items-center justify-center m-0 px-[6%] text-center font-bold leading-none tracking-[-6%] text-white [text-shadow:0_4px_32px_rgba(0,0,0,0.4)] pointer-events-none"
              >
                {title}
              </div>
            ) : null}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ScrollExpand;