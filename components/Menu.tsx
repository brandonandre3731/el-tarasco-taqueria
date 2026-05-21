import { Fragment } from "react";

type MenuCategory = {
  num: string;
  name: React.ReactNode;
  desc: string;
  price: string;
};

const CATEGORIES: MenuCategory[] = [
  {
    num: "01",
    name: (
      <>
        Street <em>tacos</em>
      </>
    ),
    desc: "Asada, al pastor, carnitas, pollo, lengua. Hand-pressed corn tortillas, charred over flame.",
    price: "from $3.75",
  },
  {
    num: "02",
    name: <em>Burritos</em>,
    desc: "Flour tortilla, your protein, rice, beans, pico, crema. Wrapped tight, griddled gold.",
    price: "from $11.00",
  },
  {
    num: "03",
    name: (
      <>
        Enchiladas <em>verdes</em>
      </>
    ),
    desc: "Roasted tomatillo salsa, queso fresco, crema, white onion. Three to a plate.",
    price: "$13.50",
  },
  {
    num: "04",
    name: <em>Quesadillas</em>,
    desc: "Oaxaca cheese, crisped on the comal. Add carne asada, mushroom, or rajas.",
    price: "from $9.50",
  },
  {
    num: "05",
    name: (
      <>
        Fresh <em>salsas</em>
      </>
    ),
    desc: "Roja, verde, habanero, salsa de molcajete. Made every morning. Spice on a scale of one to feliz.",
    price: "$3.00",
  },
  {
    num: "06",
    name: (
      <>
        Aguas <em>frescas</em>
      </>
    ),
    desc: "Jamaica, tamarindo, piña, limón con chia. Rotating flavors. Always cold.",
    price: "$4.50",
  },
  {
    num: "07",
    name: <em>Horchata</em>,
    desc: "Rice milk, cinnamon, vanilla. Family recipe. Don't ask us for the proportions — it's a love letter.",
    price: "$4.50",
  },
];

export function Menu() {
  return (
    <section className="menu" id="menu" data-screen-label="03 Menu">
      <div className="menu-head">
        <div>
          <div className="section-num" style={{ color: "var(--color-mustard)" }}>
            N°03 / The Menu
          </div>
          <h2>
            What&apos;s <em>cooking.</em>
          </h2>
        </div>
        <p className="lede">
          A working menu — built around hand-pressed tortillas, slow-braised meats, and salsas made
          fresh every morning.
        </p>
      </div>

      <div className="menu-feature">
        <div className="feature-photo" id="featurePhoto">
          <div className="stripes" />
          <div className="ph-tag">[ Featured · Quesabirria ]</div>
        </div>
        <div className="feature-meta">
          <div className="kicker">House Specialty · No°01</div>
          <h3>
            <em>Quesabirria.</em>
          </h3>
          <p>
            Crispy, cheesy, dipped to perfection — served with rich, flavorful consomé that hits
            every time. Slow-braised beef and melted cheese folded into a chile-stained tortilla,
            griddled until the edges crackle.
          </p>
          <div className="pricing">
            <div>
              <span>Single</span>$3.75
            </div>
            <div>
              <span>Three-pack</span>$10.50
            </div>
            <div>
              <span>Plate</span>$14.00
            </div>
          </div>
        </div>
      </div>

      <div className="menu-index">
        <h3 className="sec-title">— Full Menu Index</h3>

        {CATEGORIES.map((c) => (
          <a key={c.num} className="cat-row" href="#">
            <div className="num">{c.num}</div>
            <div className="name">{c.name}</div>
            <div className="desc">{c.desc}</div>
            <div className="price">{c.price}</div>
            <div className="arrow">→</div>
          </a>
        ))}
      </div>
    </section>
  );
}

export { Fragment };
