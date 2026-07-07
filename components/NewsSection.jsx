import Link from "next/link";
import Carousel from "./Carousel";
import { news } from "@/data/siteData";
import styles from "./NewsSection.module.css";

export default function NewsSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <h2>
            <span className="icon-dot">📰</span> أخر الاخبار
          </h2>
          <Link href="/news" className="btn btn-outline">
            عرض أخر الاخبار ❮
          </Link>
        </div>

        <Carousel itemsPerView={{ base: 1, sm: 2, md: 3, lg: 3 }}>
          {news.map((item) => (
            <article key={item.id} className={`card-surface ${styles.card}`}>
              <Link href={`/news_article/${item.id}`} className={styles.imgWrap}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={item.img} alt={item.title} className={styles.img} />
              </Link>
              <div className={styles.body}>
                <h3>
                  <Link href={`/news_article/${item.id}`}>{item.title}</Link>
                </h3>
                <p>{item.desc}</p>
                <div className={styles.meta}>
                  <span>📅 {item.date}</span>
                  <Link href={`/news_article/${item.id}`} className={styles.readMore}>
                    قراءة
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
