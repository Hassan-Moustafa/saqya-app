"use client";

import { useState } from "react";
import Link from "next/link";
import { mainMenu, site } from "@/data/siteData";
import styles from "./Header.module.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openSub, setOpenSub] = useState(null);

  const toggleSub = (label) => {
    setOpenSub((prev) => (prev === label ? null : label));
  };

  return (
    <header className={styles.header}>
      {/* الشريط العلوي */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <ul className={styles.topWidgets}>
            <li>
              <span aria-hidden="true">📍</span>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://maps.app.goo.gl/xaEa22ey5GTn6n2x6"
              >
                المنطقة
              </a>
            </li>
            <li>
              <span aria-hidden="true">☎</span>
              <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
            </li>
          </ul>
          <div className={styles.topSocial}>
            <a href={site.social.twitter} target="_blank" rel="noopener noreferrer" aria-label="تويتر">
              X
            </a>
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="فيسبوك">
              F
            </a>
            <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="يوتيوب">
              Y
            </a>
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="انستجرام">
              I
            </a>
          </div>
        </div>
      </div>

      {/* الشريط الرئيسى */}
      <div className={`container ${styles.mainBar}`}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoMark}>سقيا</span>
          <span className={styles.logoText}>
            {site.name}
            <small>معاً نصنع الأثر</small>
          </span>
        </Link>

        <nav className={styles.desktopNav} aria-label="التنقل الرئيسى">
          <ul>
            {mainMenu.map((item) => (
              <li
                key={item.label}
                className={item.children ? styles.hasChildren : ""}
              >
                {item.children ? (
                  <>
                    <button type="button" className={styles.navBtn}>
                      {item.label} <span aria-hidden="true">▾</span>
                    </button>
                    <ul className={styles.dropdown}>
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link href={child.href}>{child.label}</Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link href={item.href}>{item.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <a href={site.donateUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            تبرّع الآن
          </a>
          <button
            type="button"
            className={styles.burger}
            aria-label="فتح القائمة"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* القائمة المنزلقة للجوال */}
      <div
        className={`${styles.overlay} ${menuOpen ? styles.overlayOpen : ""}`}
        onClick={() => setMenuOpen(false)}
      />
      <aside className={`${styles.offCanvas} ${menuOpen ? styles.offCanvasOpen : ""}`}>
        <button
          type="button"
          className={styles.closeBtn}
          aria-label="إغلاق القائمة"
          onClick={() => setMenuOpen(false)}
        >
          ✕
        </button>
        <ul className={styles.mobileList}>
          {mainMenu.map((item) => (
            <li key={item.label}>
              {item.children ? (
                <>
                  <button
                    type="button"
                    className={styles.mobileNavBtn}
                    onClick={() => toggleSub(item.label)}
                    aria-expanded={openSub === item.label}
                  >
                    {item.label}
                    <span className={styles.menuNumber}>{item.number}</span>
                    <span
                      aria-hidden="true"
                      className={`${styles.chevron} ${
                        openSub === item.label ? styles.chevronOpen : ""
                      }`}
                    >
                      ▾
                    </span>
                  </button>
                  <ul
                    className={styles.mobileSub}
                    style={{
                      maxHeight: openSub === item.label ? "1000px" : "0px",
                    }}
                  >
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link href={child.href} onClick={() => setMenuOpen(false)}>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link
                  href={item.href}
                  className={styles.mobileNavBtn}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                  <span className={styles.menuNumber}>{item.number}</span>
                </Link>
              )}
            </li>
          ))}
        </ul>
        <div className={styles.mobileSocial}>
          <a href={site.social.facebook} target="_blank" rel="noopener noreferrer">F</a>
          <a href={site.social.twitter} target="_blank" rel="noopener noreferrer">X</a>
          <a href={site.social.youtube} target="_blank" rel="noopener noreferrer">Y</a>
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">I</a>
        </div>
      </aside>
    </header>
  );
}
