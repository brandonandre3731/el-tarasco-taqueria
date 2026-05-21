export function Footer() {
  return (
    <footer className="foot" data-screen-label="06 Footer">
      <div className="foot-top">
        <div className="big">
          Sabor
          <br />
          <em>auténtico.</em>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="logo-mini" src="/assets/logo.png" alt="El Tarasco Taqueria" />
      </div>

      <div className="foot-mid">
        <div>
          <h4>The taqueria</h4>
          <p className="tag-quote">
            A family taqueria on East River Road, bringing handcrafted recipes and bold flavors to
            Anoka, Minnesota.
          </p>
        </div>
        <div>
          <h4>Visit</h4>
          <a
            href="https://maps.google.com/?q=506+E+River+Rd+Anoka+MN+55303"
            target="_blank"
            rel="noopener noreferrer"
          >
            506 E. River Rd
            <br />
            Anoka, MN 55303
          </a>
        </div>
        <div>
          <h4>Order</h4>
          <a href="tel:7633160990">(763) 316-0990</a>
          <a href="#menu">View the menu</a>
        </div>
        <div>
          <h4>Follow</h4>
          <a
            href="https://www.facebook.com/p/El-Tarasco-Taqueria-61588310727344/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Facebook ↗
          </a>
          <a href="#story">Our story</a>
        </div>
      </div>

      <div className="foot-bot">
        <div>© 2026 El Tarasco Taqueria · Anoka, MN</div>
        <div>
          Designed by <a href="#">Yello Creative Co.</a>
        </div>
      </div>
    </footer>
  );
}
