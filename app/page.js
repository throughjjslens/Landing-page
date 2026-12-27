import FilmHero from "./FilmHero";

const THUMBS = [1, 3, 5, 7, 9];

export default function Home() {
  return (
    <main className="stage">
      <FilmHero />

      <header className="brand r0">
        <span className="brand-top">THROUGH</span>
        <span className="brand-name">JJ&rsquo;s Lens</span>
      </header>

      <section className="copy">
        <p className="eyebrow r1">Now booking 2027 | 2028</p>
        <h1>
          <span className="mask"><span className="l1">Unroll the</span></span>
          <span className="mask"><span className="l2">big day.</span></span>
        </h1>
        <p className="lead r3">Content creation for weddings and every celebration worth remembering.</p>
        <p className="mail r3">Email throughjjslens@gmail.com</p>
      </section>

      <aside className="pick r4">
        <div className="thumbs">
          {THUMBS.map((n) => (
            <img key={n} src={`/frames/f${String(n).padStart(2, "0")}.jpg`} alt="" />
          ))}
        </div>
        <a className="btn" href="https://ig.me/m/throughjjslens__">Book your date</a>
      </aside>
    </main>
  );
}
