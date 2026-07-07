"use client";

import { useEffect, useRef, useState } from "react";
import { achievements } from "@/data/siteData";
import styles from "./AchievementsSection.module.css";

// تقسيم الإنجازات إلى أعمدة مثل التصميم الأصلى
function toColumns(list, colCount) {
  const cols = Array.from({ length: colCount }, () => []);
  list.forEach((item, i) => cols[i % colCount].push(item));
  return cols;
}

function useCountUp(target, start) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf;
    const duration = 1400;
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      setValue(Math.floor(progress * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target]);
  return value;
}

function Stat({ item, start }) {
  const value = useCountUp(item.value, start);
  return (
    <div className={styles.slide}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.img} alt={item.label} />
      <div className={styles.caption}>
        <h3>{item.label}</h3>
        <p>{value.toLocaleString("ar")}</p>
      </div>
    </div>
  );
}

export default function AchievementsSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const columns = toColumns(achievements, 3);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className={styles.wrap} ref={sectionRef}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.info}>
          <h2>◆ أرقام وإحصائيات</h2>
          <p>آخر الأرقام والإحصاءات حول الخدمات المقدمة للمستفيدين والمجتمع</p>
          <a href="/achievements" className="btn btn-ghost-light">
            اعرف المزيد
          </a>
        </div>

        <div className={styles.slider}>
          {columns.map((col, ci) => (
            <div className={styles.col} key={ci} style={{ animationDelay: `${ci * 0.6}s` }}>
              {col.map((item, i) => (
                <Stat item={item} start={visible} key={i} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
