import Link from "next/link";

export default function TunaTartarLanding() {
  return (
    <div className="k-page">
      <section className="k-list-hero">
        <div className="k-eyebrow">
          <b>[</b> side dish // ttunatartare <b>]</b>
        </div>
        <h1 className="k-plain-title">Tuna Tartar 🍣</h1>
        <p className="k-lead">
          Ekosistem ana sayfası. Aşağıdan bölümlere geçebilirsin.
        </p>
        <div className="k-ctas">
          <Link className="k-btn k-btn-pri" href="/ttunatartare/reviews">
            reviews ↗
          </Link>
        </div>
      </section>
    </div>
  );
}
