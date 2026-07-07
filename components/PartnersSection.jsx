import Link from "next/link";
import Carousel from "./Carousel";
import { partners } from "@/data/siteData";
import styles from "./PartnersSection.module.css";

export default function PartnersSection() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-heading">
          <h2>
            <span className="icon-dot">🤝</span> شركاء النجاح
          </h2>
          <Link href="/partners" className="btn btn-outline">
            الانتقال لشركاء النجاح ❮
          </Link>
        </div>

        <Carousel itemsPerView={{ base: 2, sm: 3, md: 4, lg: 5 }} autoplayInterval={1800}>
          {partners.map((logo, i) => (
            <div key={i} className={styles.logoBox}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo} alt={`شريك ${i + 1}`} />
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
