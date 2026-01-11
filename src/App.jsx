import Navbar from "./components/Navbar";
import ScrollyCanvas from "./components/ScrollyCanvas";
import ScrollAnimation from "./components/ScrollAnimation";
import Overlay from "./components/Overlay";
import FooterSection from "./components/FooterSection";
import SmoothScroll from "./components/SmoothScroll";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-black text-white">
      <SmoothScroll />
      <Navbar />
      <ScrollyCanvas>
        <Overlay />
      </ScrollyCanvas>
      <ScrollAnimation />
      <FooterSection />
      <Footer />
    </div>
  );
}

export default App;
