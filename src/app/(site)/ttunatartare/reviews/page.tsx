import { headers } from "next/headers";

export const metadata = {
  title: "Yorumlarım – Tuna Tartar",
  description: "Google Maps katkıcı hesabımdan çekilen yorumlar.",
};

async function getData() {
  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") || hdrs.get("host");
  const proto = hdrs.get("x-forwarded-proto") || "https";
  const base = process.env.NEXT_PUBLIC_BASE_URL || (host ? `${proto}://${host}` : "");
  const url = `${base}/api/reviews`;

  const res = await fetch(url, { cache: "no-store" }).catch(() => null as any);
  if (!res || !res.ok) return { reviews: [] as any[] };
  const data = await res.json();
  return Array.isArray(data) ? { reviews: data } : data;
}

export default async function ReviewsPage() {
  const data = await getData();
  const reviews: any[] = Array.isArray(data?.reviews) ? data.reviews : [];

  return (
    <div className="k-page">
      <section className="k-list-hero">
        <div className="k-eyebrow">
          <b>[</b> side dish // reviews <b>]</b>
        </div>
        <h1 className="k-plain-title">Yorumlarım</h1>
        <p className="k-lead">Google Maps katkıcı hesabımdan çekilen yorumlar.</p>
      </section>

      {reviews.length === 0 ? (
        <p className="k-empty">Henüz veri yok.</p>
      ) : (
        <div className="k-reviews-grid">
          {reviews.map((r: any) => {
            const place = r?.place?.title || r?.place_name || "Google Maps";
            const rating = Number(r?.rating) || 0;
            const text = r?.text || r?.snippet || "";
            const url = r?.place?.url || r?.url || "";
            return (
              <article className="k-review-card" key={r?.id ?? `${place}-${r?.date ?? ""}`}>
                <div className="k-review-head">
                  <span className="k-review-place">{place}</span>
                  <span className="k-review-rate" aria-label={`${rating} out of 5`}>{rating} ★</span>
                </div>
                {text && <p className="k-review-text">{text}</p>}
                <div className="k-review-foot">
                  <span>{r?.date}</span>
                  {url && (
                    <a href={url} target="_blank" rel="noopener noreferrer">maps ↗</a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
