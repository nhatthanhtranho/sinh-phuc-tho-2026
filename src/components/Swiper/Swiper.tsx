"use client";

import { ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SwiperProps {
  children: ReactNode[];
  loop?: boolean;
  spaceBetween?: number;
  breakpoints?: Record<number, { slidesPerView: number }>;
  renderMore?: number;
}

export default function Swiper({
  children,
  loop = false,
  spaceBetween = 20,
  breakpoints,
  renderMore = 0,
}: SwiperProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const [slidesPerView, setSlidesPerView] = useState(1);
  const [slideWidth, setSlideWidth] = useState(0);
  const [index, setIndex] = useState(0);

  const realLength = children.length;

  /* ================= BREAKPOINT ================= */
  const resolvedBreakpoints = useMemo(
    () =>
      breakpoints || {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        1200: { slidesPerView: 4 + renderMore },
      },
    [breakpoints, renderMore],
  );

  /* ================= RESIZE (GOM CHUNG) ================= */
  useEffect(() => {
    const updateLayout = () => {
      const width = window.innerWidth;

      const keys = Object.keys(resolvedBreakpoints)
        .map(Number)
        .sort((a, b) => a - b);

      let spv = 1;

      for (let i = keys.length - 1; i >= 0; i--) {
        if (width >= keys[i]) {
          spv = resolvedBreakpoints[keys[i]].slidesPerView;
          break;
        }
      }

      setSlidesPerView(spv);

      if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        const totalGap = spaceBetween * (spv - 1);
        setSlideWidth((containerWidth - totalGap) / spv);
      }
    };

    updateLayout();
    window.addEventListener("resize", updateLayout);
    return () => window.removeEventListener("resize", updateLayout);
  }, [resolvedBreakpoints, spaceBetween]);

  /* ================= LOOP DATA ================= */
  const extendedChildren = useMemo(() => {
    if (!loop || realLength === 0) return children;

    const cloneCount = slidesPerView;
    return [
      ...children.slice(-cloneCount),
      ...children,
      ...children.slice(0, cloneCount),
    ];
  }, [children, loop, realLength, slidesPerView]);

  /* ================= INIT INDEX ================= */
  useEffect(() => {
    if (loop) setIndex(slidesPerView);
  }, [loop, slidesPerView]);

  const maxIndex = loop
    ? realLength + slidesPerView
    : Math.max(realLength - slidesPerView, 0);

  /* ================= NAV ================= */
  const next = () =>
    setIndex((i) => (loop ? i + 1 : Math.min(i + 1, maxIndex)));

  const prev = () => setIndex((i) => (loop ? i - 1 : Math.max(i - 1, 0)));

  /* ================= LOOP FIX (KHÔNG setTimeout) ================= */
  useEffect(() => {
    if (!loop) return;

    if (index >= realLength + slidesPerView) {
      setIndex(slidesPerView);
    } else if (index < slidesPerView) {
      setIndex(realLength + slidesPerView - 1);
    }
  }, [index, loop, realLength, slidesPerView]);

  /* ================= PAGINATION ================= */
  const pageCount = loop ? realLength : maxIndex + 1;

  const activeIndex = loop
    ? (index - slidesPerView + realLength) % realLength
    : index;

  /* ================= RENDER ================= */
  return (
    <div className="relative w-full">
      <div ref={containerRef} className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 will-change-transform"
          style={{
            gap: spaceBetween,
            transform: `translate3d(-${
              index * (slideWidth + spaceBetween)
            }px,0,0)`,
          }}
        >
          {extendedChildren.map((child, i) => (
            <div key={i} className="shrink-0" style={{ width: slideWidth }}>
              {child}
            </div>
          ))}
        </div>
      </div>

      {realLength > slidesPerView && (
        <>
          <button
            onClick={prev}
            className="absolute -left-3 top-1/2 -translate-y-1/2 z-10 rounded-full p-2 shadow bg-amber-500 hover:brightness-110"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>

          <button
            onClick={next}
            className="absolute -right-3 top-1/2 -translate-y-1/2 z-10 rounded-full p-2 shadow bg-amber-500 hover:brightness-110"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </>
      )}

      {pageCount > 1 && (
        <div className="flex justify-center mt-4 gap-2">
          {Array.from({ length: pageCount }).map((_, i) => (
            <span
              key={i}
              onClick={() => setIndex(loop ? i + slidesPerView : i)}
              className={`h-2 w-2 rounded-full cursor-pointer transition ${
                i === activeIndex ? "bg-amber-500 scale-125" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
