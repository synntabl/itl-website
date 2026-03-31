import Header from './components/Header';
import Hero from './components/Hero';
import MetricsStrip from './components/MetricsStrip';
import ServicesGrid from './components/ServicesGrid';
import ProcessSection from './components/ProcessSection';
import FreightManifest from './components/FreightManifest';
import CtaSection from './components/CtaSection';

const App = () => {
  return (
    <div className="font-sans text-[#1a1c1c] bg-[#f9f9f9]">
      <Header />
      <main className="pt-24">
        <Hero />
        <MetricsStrip />
        <ServicesGrid />
        <ProcessSection />
        <FreightManifest />
        <CtaSection />
      </main>
      <footer className="bg-[#1A1C1C] border-t-8 border-[#D32F16] grid grid-cols-1 md:grid-cols-2 w-full px-10 py-16 gap-12">
        <div>
          <div className="text-white font-black text-2xl mb-8">ITL</div>
          <p className="technical-label text-gray-400 text-xs uppercase tracking-widest max-w-sm mb-12 leading-loose">
            The Kinetic Architect of global logistics. Engineering absolute reliability through modular infrastructure and algorithmic precision.
          </p>
          <div className="text-gray-500 technical-label font-medium uppercase tracking-widest text-[10px]">
            © 2026 ITL LOGISTICS. THE KINETIC ARCHITECT. ALL RIGHTS RESERVED.
          </div>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div className="flex flex-col gap-4">
            <h5 className="text-white font-black uppercase text-sm tracking-tighter mb-2">Network</h5>
            {['Global Network', 'Carrier Portal', 'Sustainability'].map((link) => (
              <a key={link} href="#" className="text-gray-400 technical-label font-medium uppercase tracking-widest text-xs hover:text-[#D32F16] transition-colors duration-150">
                {link}
              </a>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <h5 className="text-white font-black uppercase text-sm tracking-tighter mb-2">Legal</h5>
            {['Compliance', 'Terms of Freight', 'Privacy Policy'].map((link) => (
              <a key={link} href="#" className="text-gray-400 technical-label font-medium uppercase tracking-widest text-xs hover:text-[#D32F16] transition-colors duration-150">
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
