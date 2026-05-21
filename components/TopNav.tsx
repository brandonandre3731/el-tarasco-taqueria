export function TopNav() {
  return (
    <nav className="topnav">
      <a href="#hero" className="brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/logo.png" alt="" />
        <span className="brand-text">El Tarasco</span>
      </a>
      <div className="links">
        <a href="#story">Story</a>
        <a href="#menu">Menu</a>
        <a href="#gallery">Kitchen</a>
        <a href="#find">Find Us</a>
      </div>
      <a href="tel:7633160990" className="call" aria-label="Call (763) 316-0990">
        <span className="call-full">Call · (763) 316-0990</span>
        <span className="call-short" aria-hidden="true">☎ Call</span>
      </a>
    </nav>
  );
}
