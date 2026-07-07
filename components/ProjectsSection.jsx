"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { projects } from "@/data/siteData";
import styles from "./ProjectsSection.module.css";

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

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
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" ref={sectionRef}>
      <div className="container">
        <div className="section-heading">
          <h2>
            <span className="icon-dot">◈</span> مشاريع الجمعية
          </h2>
          <Link href="/projects" className="btn btn-outline">
            الانتقال لمشاريع الجمعية ❮
          </Link>
        </div>

        <div className={styles.grid}>
          {projects.map((project) => (
            <article key={project.id} className={`card-surface ${styles.card}`}>
              <Link href={`/project/${project.id}`} className={styles.imgWrap}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={project.img} alt={project.title} className={styles.img} />
              </Link>
              <div className={styles.body}>
                <h3>
                  <Link href={`/project/${project.id}`}>{project.title}</Link>
                </h3>
                <p>{project.desc}</p>

                <div className={styles.progressRow}>
                  <div className={styles.progressTrack}>
                    <div
                      className={styles.progressFill}
                      style={{ width: visible ? `${project.percent}%` : "0%" }}
                    />
                  </div>
                  <span className={styles.progressValue}>{project.percent}%</span>
                </div>

                <div className={styles.status}>
                  <span aria-hidden="true">🛠</span> الحالة: {project.status}
                </div>

                <Link href={`/project/${project.id}`} className={styles.details}>
                  تفاصيل ❮
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
