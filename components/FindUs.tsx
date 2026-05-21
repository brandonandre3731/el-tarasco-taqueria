import { HoursList } from "./HoursList";

export function FindUs() {
  return (
    <section className="find" id="find" data-screen-label="05 Find Us">
      <div className="find-grid">
        <div>
          <div className="section-num" style={{ color: "var(--color-mustard)" }}>
            N°05 / Find Us
          </div>
          <h2>
            Come <em>hungry.</em>
          </h2>

          <div className="address-card">
            <div className="row">
              <div className="label">Address</div>
              <div className="val">
                <a
                  href="https://maps.google.com/?q=506+E+River+Rd+Anoka+MN+55303"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  506 E. River Road
                  <small>Anoka, Minnesota 55303 — get directions ↗</small>
                </a>
              </div>
            </div>
            <div className="row">
              <div className="label">Phone</div>
              <div className="val">
                <a href="tel:7633160990">
                  (763) 316-0990
                  <small>Call to order — pickup ready in ~15 min</small>
                </a>
              </div>
            </div>
            <div className="row">
              <div className="label">Social</div>
              <div className="val">
                <a
                  href="https://www.facebook.com/p/El-Tarasco-Taqueria-61588310727344/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Find us on Facebook
                  <small>Daily specials, photos, hours updates</small>
                </a>
              </div>
            </div>
            <div className="row">
              <div className="label">Hours</div>
              <div
                className="val"
                style={{ fontFamily: "var(--font-sans)", fontSize: "14px", width: "100%" }}
              >
                <HoursList />
              </div>
            </div>
          </div>
        </div>

        <div className="find-map">
          <iframe
            src="https://www.google.com/maps?q=506+E+River+Rd,+Anoka,+MN+55303&z=15&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Map to El Tarasco Taqueria, 506 E. River Rd, Anoka MN"
          />
          <div className="map-frame" />
          <div className="map-corner tl" />
          <div className="map-corner tr" />
          <div className="map-corner bl" />
          <div className="map-corner br" />
          <div className="map-tag">El Tarasco · 506 E. River Rd</div>
          <a
            className="map-open"
            href="https://maps.google.com/?q=506+E+River+Rd+Anoka+MN+55303"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions ↗
          </a>
          <div className="compass">N ↑ · Anoka, MN</div>
        </div>
      </div>
    </section>
  );
}
