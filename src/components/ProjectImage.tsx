/**
 * תמונת "לפני ואחרי" של פרויקט אמיתי בתוך גוף העמוד.
 * מקבלת WebP מאופטם מ-public/images/projects, עם alt שמתאר את מה שרואים
 * (לא מילת מפתח) ו-caption קצר. width/height נמסרים כדי למנוע קפיצת פריסה (CLS).
 */
export default function ProjectImage({
  src,
  alt,
  caption,
  width: w = 1280,
  height: h = 853,
  small,
}: {
  src: string;
  alt: string;
  caption?: string;
  // MDX כאן לא מעביר ביטויי JS, ולכן המידות מגיעות לרוב כמחרוזת (width="720").
  width?: number | string;
  height?: number | string;
  /** גרסה ברוחב 640 של אותה תמונה; כשקיימת, הדפדפן בוחר לפי רוחב המסך (srcset). */
  small?: string;
}) {
  const width = Number(w) || 1280;
  const height = Number(h) || 853;
  // תמונה לאורך מוצגת צרה וממורכזת, כדי שלא תתפוס מסך שלם במחשב.
  const portrait = height > width;
  const sizes = portrait ? "(min-width: 640px) 448px, 100vw" : "(min-width: 1024px) 768px, 100vw";
  return (
    <figure className={portrait ? "mx-auto my-7 max-w-md" : "my-7"}>
      <img
        src={src}
        srcSet={small ? `${small} 640w, ${src} ${width}w` : undefined}
        sizes={small ? sizes : undefined}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-xl border border-slate-200"
      />
      {caption ? (
        <figcaption className="mt-2 text-center text-sm text-ink-500">{caption}</figcaption>
      ) : null}
    </figure>
  );
}
