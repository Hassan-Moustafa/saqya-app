import styles from "./VerseBanner.module.css";

export default function VerseBanner() {
  return (
    <div className={styles.banner}>
      <div className="container">
        <p className={styles.verse}>
          مَّن ذَا الَّذِي يُقْرِضُ اللَّهَ قَرْضًا حَسَنًا فَيُضَاعِفَهُ لَهُ أَضْعَافًا كَثِيرَةً ۚ وَاللَّهُ
          يَقْبِضُ وَيَبْسُطُ وَإِلَيْهِ تُرْجَعُونَ
          <br />
          <span>(245) البقرة</span>
        </p>
      </div>
    </div>
  );
}
