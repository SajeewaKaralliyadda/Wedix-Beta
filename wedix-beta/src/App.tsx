import Header from "./components/Header";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import StatsAndTestimonials from "./components/StatsAndTestimonials";
import Blog from "./components/Blog";
import Pricing from "./components/Pricing";
import GiftShop from "./components/GiftShop";
function App() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <StatsAndTestimonials />
        <Pricing />
        <Blog />
        <GiftShop />
      </main>
      <Footer />
    </div>
  );
}

export default App;
