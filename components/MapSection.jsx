import { site } from "@/data/siteData";
import styles from "./MapSection.module.css";

export default function MapSection() {
  return (
    <div className={styles.wrap}>
      <iframe
        title={`${site.name} - خريطة الموقع`}
        src={`https://www.google.com/maps?q=${site.mapQuery}&output=embed`}
        className={styles.iframe}
        loading="lazy"
        allowFullScreen
      />
    </div>
  );
}
