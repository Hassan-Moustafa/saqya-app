"use client";

import { useEffect, useRef, useState, Children } from "react";
import styles from "./Carousel.module.css";

/**
 * كاروسيل بسيط قابل لإعادة الاستخدام
 * itemsPerView: { base, sm, md, lg } عدد العناصر الظاهرة حسب حجم الشاشة
 */
export default function Carousel({
  children,
  itemsPerView = { base: 1, sm: 2, md: 3, lg: 4 },
  autoplay = true,
  autoplayInterval = 3000,
  gap = 20,
}) {
  const items = Children.toArray(children);
  const [visible, setVisible] = useState(itemsPerView.base);
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);
  const touchStartX = useRef(0);
  const trackRef = useRef(null);

  useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      if (w >= 1200) setVisible(itemsPerView.lg);
      else if (w >= 780) setVisible(itemsPerView.md);
      else if (w >= 600) setVisible(itemsPerView.sm);
      else setVisible(itemsPerView.base);
    };
    calc();
    window.addEventListener("resize", calc);
    return () => window.removeEventListener("resize", calc);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const maxIndex = Math.max(items.length - visible, 0);

  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));

  const resetAutoplay = () => {
    clearInterval(timerRef.current);
    if (autoplay && items.length > visible) {
      timerRef.current = setInterval(next, autoplayInterval);
    }
  };

  useEffect(() => {
    resetAutoplay();
    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible, maxIndex, autoplay]);

  useEffect(() => {
    if (index > maxIndex) setIndex(maxIndex);
  }, [maxIndex, index]);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      diff > 0 ? next() : prev();
      resetAutoplay();
    }
  };

  const widthPercent = 100 / visible;
  const translate = -(index * widthPercent);

  return (
    <div className={styles.wrap}>
      {items.length > visible && (
        <button
          type="button"
          className={`${styles.nav} ${styles.navPrev}`}
          onClick={() => { prev(); resetAutoplay(); }}
          aria-label="السابق"
        >
          ❮
        </button>
      )}

      <div
        className={styles.viewport}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div
          ref={trackRef}
          className={styles.track}
          style={{
            transform: `translateX(${translate}%)`,
            gap: `${gap}px`,
          }}
        >
          {items.map((child, i) => (
            <div
              key={i}
              className={styles.slide}
              style={{
                flex: `0 0 calc(${widthPercent}% - ${(gap * (visible - 1)) / visible}px)`,
              }}
            >
              {child}
            </div>
          ))}
        </div>
      </div>

      {items.length > visible && (
        <button
          type="button"
          className={`${styles.nav} ${styles.navNext}`}
          onClick={() => { next(); resetAutoplay(); }}
          aria-label="التالى"
        >
          ❯
        </button>
      )}
    </div>
  );
}
