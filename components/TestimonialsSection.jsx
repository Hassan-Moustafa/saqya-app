import Link from "next/link";
import { testimonials } from "@/data/siteData";
import styles from "./TestimonialsSection.module.css";

export default function TestimonialsSection() {
  return (
    <section className={styles.wrap}>
      <span className={`${styles.comma} ${styles.comma1}`} aria-hidden="true">
        ”
      </span>
      <span className={`${styles.comma} ${styles.comma2}`} aria-hidden="true">
        ”
      </span>

      <div className={`container ${styles.inner}`}>
        <div className="section-heading">
          <h2 className={styles.title}>
            <span className="icon-dot">💬</span> قالوا عنا
          </h2>
          <Link href="/talk-about" className="btn btn-outline">
            الانتقال الى اراء العملاء ❮
          </Link>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={i} className={styles.card}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.img} alt={t.name} className={styles.avatar} />
              <h3>{t.name}</h3>
              <span className={styles.role}>{t.role}</span>
              <hr />
              <p>{t.text}</p>
              <hr />
              <div className={styles.stars} aria-label={`${t.stars} من 5 نجوم`}>
                {Array.from({ length: 5 }).map((_, s) => (
                  <span key={s} className={s < t.stars ? styles.starOn : styles.starOff}>
                    ★
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
