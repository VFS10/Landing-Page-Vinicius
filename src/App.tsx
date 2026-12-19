import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { Differentials } from '@/components/Differentials';
import { Cases } from '@/components/Cases';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Differentials />
        <Cases />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
