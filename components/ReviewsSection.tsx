"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const REVIEW_IMAGES = [
  { src: "/images/reviews/review-sharon-paran.jpg", width: 874, height: 1200 },
  { src: "/images/reviews/review-niri-paran.jpg", width: 1200, height: 827 },
  { src: "/images/reviews/review-1.jpg", width: 1200, height: 467 },
  { src: "/images/reviews/review-2.jpg", width: 870, height: 1200 },
  { src: "/images/reviews/review-3.jpg", width: 1200, height: 1069 },
  { src: "/images/reviews/review-4.jpg", width: 1160, height: 1200 },
  { src: "/images/reviews/review-5.jpg", width: 554, height: 1200 },
  { src: "/images/reviews/review-6.jpg", width: 1200, height: 900 },
  { src: "/images/reviews/review-7.jpg", width: 1200, height: 829 },
  { src: "/images/reviews/review-8.jpg", width: 1200, height: 1182 },
] as const;

/** Seconds for the auto-scroll to pass one full copy of the list. */
const AUTO_SCROLL_SECONDS = 60;

export function ReviewsSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const firstCopyRef = useRef<HTMLUListElement>(null);
  // Auto-scroll runs until the visitor touches, clicks or scrolls the list;
  // from then on they scroll it themselves and it never moves on its own again.
  const [manual, setManual] = useState(false);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const firstCopy = firstCopyRef.current;
    if (manual || !scroller || !firstCopy) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Reviews run top → bottom: start one copy down and scroll back toward 0,
    // jumping forward a copy at the top so the loop is seamless.
    let position = firstCopy.offsetHeight;
    let last = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const copyHeight = firstCopy.offsetHeight;
      position -= (copyHeight / AUTO_SCROLL_SECONDS) * ((now - last) / 1000);
      last = now;
      if (position <= 0) position += copyHeight;
      scroller.scrollTop = position;
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [manual]);

  const takeOver = () => setManual(true);

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-magenta px-4 pt-12 pb-14 sm:px-6 lg:px-4"
      aria-labelledby="reviews-heading"
    >
      <h2
        id="reviews-heading"
        lang="he"
        dir="rtl"
        className="text-center font-hebrew text-[32px] font-bold leading-none text-cream sm:text-[34px]"
      >
        ברוררררר שנהנתם
      </h2>
      <p
        lang="he"
        dir="rtl"
        className="mt-3 text-center font-hebrew text-[14px] font-semibold text-cream/90"
      >
        {manual ? "גללו כדי לקרוא עוד" : "געו בהמלצות כדי לגלול בעצמכם"}
      </p>

      <div
        ref={scrollerRef}
        tabIndex={0}
        aria-label="המלצות"
        onPointerDown={takeOver}
        onTouchStart={takeOver}
        onWheel={takeOver}
        onKeyDown={takeOver}
        className="reviews-marquee relative mx-auto mt-6 h-[70dvh] max-h-[640px] w-full max-w-[420px] overflow-y-auto outline-none"
      >
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            ref={copy === 0 ? firstCopyRef : undefined}
            className="m-0 flex list-none flex-col gap-6 p-0 pb-6"
            aria-hidden={copy === 1}
          >
            {REVIEW_IMAGES.map((image, index) => (
              <li key={`${copy}-${image.src}`}>
                <div
                  className="block w-full overflow-hidden rounded-[5px] border-2 border-cream bg-white shadow-[0_12px_30px_rgba(0,0,0,0.25)]"
                >
                  <Image
                    src={image.src}
                    alt={copy === 0 ? `המלצה ${index + 1}` : ""}
                    width={image.width}
                    height={image.height}
                    sizes="420px"
                    className="h-auto w-full"
                  />
                </div>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
