import Link from "next/link";

export default function PlaceholderPage({ params }) {
  const path = "/" + (params.slug || []).join("/");

  return (
    <section className="section">
      <div className="container" style={{ textAlign: "center", padding: "60px 0" }}>
        <span className="eyebrow">قيد الإنشاء</span>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: "34px", margin: "16px 0" }}>
          هذه الصفحة لم تُبنَ بعد
        </h1>
        <p style={{ color: "var(--gray)", marginBottom: "26px" }}>
          الرابط <code>{path}</code> موجود فى القائمة لكن محتواه لم يُنقل من الموقع الأصلى بعد.
          بنينا الصفحة الرئيسية بكل أقسامها وحركاتها، وهذه الصفحة عنصر نائب (placeholder) فقط.
        </p>
        <Link href="/" className="btn btn-primary">
          العودة للصفحة الرئيسية
        </Link>
      </div>
    </section>
  );
}
