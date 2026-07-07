"use client";

import { useEffect, useState } from "react";
import styles from "./CookieConsent.module.css";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem("cookie_consent") !== "true") {
        setVisible(true);
      }
    } catch (e) {
      setVisible(true);
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem("cookie_consent", "true");
    } catch (e) {
      /* المتصفح يمنع التخزين المحلى */
    }
    setVisible(false);
  };

  return (
    <div className={`${styles.banner} ${visible ? styles.show : ""}`} role="dialog" aria-live="polite">
      <p>هذا الموقع يستخدم ملفات تعريف الارتباط لتحسين تجربتك. بمتابعتك لتصفح الموقع فإنك توافق على استخدامنا لها.</p>
      <button type="button" onClick={accept} className="btn btn-primary">
        موافق
      </button>
    </div>
  );
}
