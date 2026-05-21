import { TopNav } from "@/components/TopNav";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Story } from "@/components/Story";
import { Menu } from "@/components/Menu";
import { Gallery } from "@/components/Gallery";
import { FindUs } from "@/components/FindUs";
import { Footer } from "@/components/Footer";
import { FloatingCall } from "@/components/FloatingCall";

export default function Home() {
  return (
    <>
      <TopNav />
      <Hero />
      <Marquee />
      <Story />
      <div className="divider-stars">✦ &nbsp; ✦ &nbsp; ✦</div>
      <Menu />
      <Gallery />
      <FindUs />
      <Footer />
      <FloatingCall />
    </>
  );
}
