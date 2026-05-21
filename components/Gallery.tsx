type Tile = {
  cls: string;
  ph: string;
  tag: string;
  caption?: string;
};

const TILES: Tile[] = [
  {
    cls: "g1",
    ph: "ph-1",
    tag: "01 / Quesabirria",
    caption: "“Dipped in consomé, crackled on the griddle.”",
  },
  { cls: "g2", ph: "ph-2", tag: "02 / Tacos" },
  {
    cls: "g3",
    ph: "ph-3",
    tag: "03 / Chips & Salsas",
    caption: "“Charred on the comal.”",
  },
  { cls: "g4", ph: "ph-4", tag: "04 / Burritos" },
  { cls: "g5", ph: "ph-5", tag: "05 / Nachos" },
  {
    cls: "g6",
    ph: "ph-6",
    tag: "06 / Quesadillas",
    caption: "“Pressed by hand, before the sun.”",
  },
  { cls: "g7", ph: "ph-7", tag: "07 / Chips & Queso" },
  { cls: "g8", ph: "ph-8", tag: "08 / Churros" },
];

export function Gallery() {
  return (
    <section className="gallery" id="gallery" data-screen-label="04 Kitchen">
      <div className="gallery-head">
        <div>
          <div className="section-num">N°04 / The Kitchen</div>
          <h2>
            Made fresh, <em>daily.</em>
          </h2>
        </div>
        <p className="lede">Inside the kitchen on a weekday afternoon. Masa, fire, hands, repeat.</p>
      </div>

      <div className="gallery-grid">
        {TILES.map((t) => (
          <div key={t.cls} className={`g ${t.cls}`}>
            <div className={`ph ${t.ph}`} />
            <div className="stripes" />
            <div className="tag">{t.tag}</div>
            {t.caption && <div className="caption">{t.caption}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}
