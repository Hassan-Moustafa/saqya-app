"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Carousel from "./Carousel";
import { services } from "@/data/siteData";
import styles from "./ServicesSection.module.css";

const FILTERS = [
  { key: "all", label: "الكل" },
  { key: "electronics", label: "خدمات مباشرة" },
];

export default function ServicesSection() {
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(
    () => (filter === "all" ? services : services.filter((s) => s.category === filter)),
    [filter]
  );

  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <h2>
            <span className="icon-dot">✦</span> خدمات الجمعية
          </h2>
          <Link href="/departs-services" className="btn btn-outline">
            الانتقال لخدمات الجمعية ❮
          </Link>
        </div>

        <div className={styles.filters}>
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`${styles.filterBtn} ${filter === f.key ? styles.filterActive : ""}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <Carousel itemsPerView={{ base: 1, sm: 2, md: 3, lg: 4 }}>
          {filtered.map((service) => (
            <article key={service.id} className={`card-surface ${styles.card}`}>
              <Link href={`/service/${service.id}`} className={styles.cardImgWrap}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={service.img} alt={service.title} className={styles.cardImg} />
              </Link>
              <div className={styles.cardBody}>
                <h3>
                  <Link href={`/service/${service.id}`}>{service.title}</Link>
                </h3>
                <p>{service.desc}</p>
                <div className={styles.cardActions}>
                  <Link href={`/service/${service.id}`} className="btn btn-outline">
                    المزيد ❮
                  </Link>
                  <ShareButton url={`/service/${service.id}`} />
                </div>
              </div>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}

function ShareButton({ url }) {
  const [copied, setCopied] = useState(false);
  const onClick = async () => {
    try {
      const full = typeof window !== "undefined" ? window.location.origin + url : url;
      await navigator.clipboard.writeText(full);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      /* تجاهل أخطاء الحافظة */
    }
  };
  return (
    <button
      type="button"
      className={`${styles.shareBtn} ${copied ? styles.shareBtnActive : ""}`}
      onClick={onClick}
      aria-label="نسخ رابط المشاركة"
    >
      {copied ? "تم النسخ ✓" : "🔗"}
    </button>
  );
}
