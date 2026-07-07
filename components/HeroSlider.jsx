"use client";

import { useEffect, useRef, useState } from "react";
import { heroSlides } from "@/data/siteData";
import styles from "./HeroSlider.module.css";

const POSITIONS = ["pos3", "pos2", "pos1", "pos0"];

export default function HeroSlider() {
  const [order, setOrder] = useState(() => heroSlides.map((_, i) => i));
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);
  const touchStartX = useRef(0);

  const next = () => {
    setOrder((prev) => {
      const arr = [...prev];
      arr.push(arr.shift());
      return arr;
    });
    setCurrent((c) => (c + 1) % heroSlides.length);
  };

  const prev = () => {
    setOrder((prev) => {
      const arr = [...prev];
      arr.unshift(arr.pop());
      return arr;
    });
    setCurrent((c) => (c - 1 + heroSlides.length) % heroSlides.length);
  };

  const resetAutoplay = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 5000);
  };

  useEffect(() => {
    resetAutoplay();
    return () => clearInterval(timerRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goTo = (index) => {
    const diff = (index - current + heroSlides.length) % heroSlides.length;
    for (let i = 0; i < diff; i++) next();
    resetAutoplay();
  };

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      diff > 0 ? next() : prev();
      resetAutoplay();
    }
  };

  const active = heroSlides[current];

  return (
    <section className={styles.hero}>
      {/*
        ضع ملف الفيديو الخاص بك فى public/video/hero.mp4 لتفعيل خلفية الفيديو،
        أو احذف الوسم بالكامل لاستخدام الخلفية اللونية فقط.
      */}
      <video className={styles.video} autoPlay muted loop playsInline poster="/img/main_slide/slide-1.webp">
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div className={styles.overlay} />

      <div className={`container ${styles.inner}`}>
        <div className={styles.description}>
          <span className="eyebrow">جمعية سقيا الماء</span>
          <h1>{active.title}</h1>
          <p>{active.text}</p>
          <a href={active.link} className="btn btn-ghost-light">
            اعرف المزيد
          </a>

          <div className={styles.controls}>
            <button type="button" onClick={() => { prev(); resetAutoplay(); }} aria-label="السابق">
              ❮
            </button>
            <div className={styles.dots}>
              {heroSlides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`الشريحة ${i + 1}`}
                  className={`${styles.dot} ${i === current ? styles.dotActive : ""}`}
                  onClick={() => goTo(i)}
                />
              ))}
            </div>
            <button type="button" onClick={() => { next(); resetAutoplay(); }} aria-label="التالى">
              ❯
            </button>
          </div>
        </div>

        <div
          className={styles.stack}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {order.map((slideIndex, posIdx) => {
            const slide = heroSlides[slideIndex];
            return (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={slideIndex}
                src={slide.img}
                alt={slide.title}
                className={`${styles.slideImg} ${styles[POSITIONS[posIdx]]}`}
                onClick={() => goTo(slideIndex)}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
