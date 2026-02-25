import { StockTicker } from './components/StockTicker';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Portfolio } from './components/Portfolio';
import { Investor } from './components/Investor';
import { Newsroom } from './components/Newsroom';
import { Sustainability } from './components/Sustainability';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <StockTicker />
      <Header />
      <Hero />
      <About />
      <Portfolio />
      <Investor />
      <Sustainability />
      <Newsroom />
      <Contact />
      <Footer />
    </div>
  );
}