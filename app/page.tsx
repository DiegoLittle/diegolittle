import FeatureGrid from "@/components/FeatureGrid";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";

export default function Page() {
  return (
    <div className="container">
      <Nav />
      <Hero />
      <FeatureGrid />
      <Footer />
    </div>
  );
}