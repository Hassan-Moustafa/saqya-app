import Link from "next/link";
import { site, mainMenu } from "@/data/siteData";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.contactsBand}`}>
        <span className={styles.bandTitle}>قنوات التواصل</span>
        <ul className={styles.contactsList}>
          <li>
            <a href={`tel:${site.phone}`}>
              <span className={styles.contactIcon}>☎</span>
              <span>
                <strong>الرقم الموحد</strong>
                <em dir="ltr">{site.phone}</em>
              </span>
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`}>
              <span className={styles.contactIcon}>✉</span>
              <span>
                <strong>البريد الإلكتروني</strong>
                <em dir="ltr">{site.email}</em>
              </span>
            </a>
          </li>
          <li>
            <a href={site.social.twitter} target="_blank" rel="noopener noreferrer">
              <span className={styles.contactIcon}>X</span>
              <span>
                <strong>منصة إكس</strong>
                <em dir="ltr">{site.social.twitter}</em>
              </span>
            </a>
          </li>
          <li>
            <span className={styles.contactStatic}>
              <span className={styles.contactIcon}>⌂</span>
              <span>
                <strong>مقر الجمعية</strong>
                <em>{site.address}</em>
              </span>
            </span>
          </li>
        </ul>
      </div>

      <div className={`container ${styles.mainGrid}`}>
        <div className={styles.brand}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo.webp" alt={`${site.name} - الشعار`} className={styles.logoImg} />
          <p>{site.license}</p>
        </div>

        <div className={styles.linksCol}>
          <h3>تعرف علينا</h3>
          <ul className={styles.linkGrid}>
            {mainMenu
              .filter((item) => item.href)
              .map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>❮ {item.label}</Link>
                </li>
              ))}
            <li>
              <Link href="/services">❮ الخدمات</Link>
            </li>
          </ul>

          <div className={styles.social}>
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="فيسبوك">F</a>
            <a href={site.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="تويتر">X</a>
            <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="يوتيوب">Y</a>
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="انستجرام">I</a>
          </div>
        </div>
      </div>

      <div className={styles.copyright}>
        <div className={`container ${styles.copyrightInner}`}>
          <span>جميع الحقوق محفوظة لـ {site.name} © {year}</span>
          <a
            href="https://radtech.sa"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.poweredBy}
          >
            بدعم من: مؤسسة الاشعاع الرقمى
          </a>
        </div>
      </div>
    </footer>
  );
}
