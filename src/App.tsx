import Header from "./components/Header";
import Hero from "./components/Hero";
import Indicators from "./components/Indicators";
import Approach from "./components/Approach";
import TrustStrip from "./components/TrustStrip";
import Solutions from "./components/Solutions";
import Contact from "./components/Contact";
import Location from "./components/Location";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Indicators />
        <Approach />
        <TrustStrip />
        <Solutions />
        <Contact />
        <Location />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
