"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/siteData";
import styles from "./WhatsAppButton.module.css";

export default function WhatsAppButton() {
  const [href, setHref] = useState(`https://wa.me/${site.phone}`);

  useEffect(() => {
    const pageUrl = encodeURIComponent(window.location.href);
    const message = encodeURIComponent(`مرحباً، أحتاج المساعدة بخصوص هذه الصفحة: ${window.location.href}`);
    setHref(`https://wa.me/${site.phone}?text=${message}&url=${pageUrl}`);
  }, []);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.button}
      aria-label="تواصل عبر واتساب"
    >
      <svg viewBox="0 0 32 32" width="20" height="20" aria-hidden="true" fill="currentColor">
        <path d="M16.001 3C9.373 3 4 8.373 4 15c0 2.386.699 4.607 1.902 6.475L4 29l7.72-1.86A11.94 11.94 0 0 0 16 27c6.628 0 12-5.373 12-12S22.63 3 16.001 3Zm0 21.6c-1.86 0-3.59-.52-5.07-1.42l-.363-.216-4.58 1.103 1.14-4.463-.238-.373A9.55 9.55 0 0 1 5.4 15c0-5.86 4.74-10.6 10.6-10.6S26.6 9.14 26.6 15 21.86 24.6 16 24.6Zm5.79-7.94c-.317-.159-1.874-.925-2.164-1.03-.29-.106-.501-.159-.712.159-.21.317-.818 1.03-1.003 1.24-.185.212-.37.238-.686.08-.317-.16-1.336-.492-2.545-1.57-.941-.84-1.577-1.878-1.762-2.195-.185-.318-.02-.49.139-.648.143-.142.317-.37.475-.556.159-.185.212-.318.317-.53.106-.211.053-.396-.026-.555-.08-.159-.712-1.716-.976-2.35-.257-.617-.518-.533-.712-.543-.185-.009-.396-.011-.607-.011-.211 0-.554.08-.844.397-.29.317-1.107 1.083-1.107 2.64s1.133 3.062 1.29 3.274c.159.212 2.229 3.403 5.401 4.773.755.326 1.344.52 1.803.665.758.241 1.448.207 1.994.126.608-.091 1.874-.766 2.138-1.505.264-.74.264-1.373.185-1.505-.08-.132-.29-.212-.607-.37Z" />
      </svg>
      <span>تواصل عبر واتساب</span>
    </a>
  );
}
