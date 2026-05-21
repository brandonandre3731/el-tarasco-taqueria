const ITEMS = [
  "Tacos al pastor",
  "Burritos",
  "Enchiladas verdes",
  "Quesadillas",
  "Salsas frescas",
  "Aguas frescas",
  "Horchata",
  "Sabor auténtico",
];

function MarqueeRun() {
  return (
    <span>
      {ITEMS.map((item, i) => (
        <span key={i}>
          {item} <em className="star">✦</em>
        </span>
      ))}
    </span>
  );
}

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        <MarqueeRun />
        <MarqueeRun />
      </div>
    </div>
  );
}
