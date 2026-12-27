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
        <p className="eyebrow">Now booking 2027 | 2028</p>
        <h1>
          Coming soon<span className="dot">.</span>
          <br />
          <em>Unroll the day.</em>
        </h1>
        <p className="lead">
          Content creation for weddings and every celebration worth remembering.
        </p>
        <div className="actions">
          <a className="btn" href="https://ig.me/m/throughjjslens__">
            Message me on Instagram
          </a>
          <a className="btn ghost" href="https://www.instagram.com/throughjjslens__/">
            @throughjjslens__
          </a>
        </div>
        <p className="mail">Or email throughjjslens@gmail.com</p>
      </section>

      <p className="hint">Scroll or drag to roll the film</p>
    </main>
  );
}
