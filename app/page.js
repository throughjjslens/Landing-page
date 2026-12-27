import FilmHero from "./FilmHero";

export default function Home() {
  return (
    <main className="stage">
      <FilmHero />

      <header className="brand">
        <span className="brand-top">THROUGH</span>
        <span className="brand-name">JJ&rsquo;s Lens</span>
      </header>

      <section className="copy">
        <p className="presents r1">Through JJ&rsquo;s Lens presents</p>
        <h1 className="r2">
          <span className="mask"><span>Coming soon<i className="dot">.</i></span></span>
        </h1>
        <p className="tag r3">
          <em>Unroll the day.</em>
        </p>
        <p className="eyebrow r4">Now booking 2027 | 2028</p>
        <p className="lead r4">
          Content creation for weddings and every celebration worth remembering.
        </p>
        <div className="actions r5">
          <a className="btn" href="https://ig.me/m/throughjjslens__">Message me on Instagram</a>
          <a className="btn ghost" href="https://www.instagram.com/throughjjslens__/">@throughjjslens__</a>
        </div>
        <p className="mail r5">Or email throughjjslens@gmail.com</p>
      </section>
    </main>
  );
}
