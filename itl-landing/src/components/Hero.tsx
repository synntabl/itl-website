import { useState } from 'react';
import shipyardImg from '../assets/hero_shipyard.jpg';

const Hero = () => {
  const [formData, setFormData] = useState({ origin: '', destination: '', cargoType: "20' DRY CONTAINER" });

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Calculating route from ${formData.origin} to ${formData.destination}...`);
  };

  return (
    <section id="hero" className="min-h-[870px] grid grid-cols-1 lg:grid-cols-12">
      {/* Left column */}
      <div className="lg:col-span-7 bg-white p-10 lg:p-20 flex flex-col justify-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 diagonal-accent opacity-20"></div>
        <h1 className="font-black text-6xl md:text-8xl text-[#1A1C1C] leading-[0.9] uppercase tracking-tighter mb-8">
          KINETIC<br /><span className="text-[#D32F16]">PRECISION.</span>
        </h1>
        <p className="technical-label text-xl text-secondary max-w-xl mb-12 uppercase tracking-wide">
          The architectural backbone of global commerce. Real-time routing, instant quoting, and industrial-scale execution.
        </p>

        {/* Quote form */}
        <form onSubmit={handleCalculate} className="bg-[#f3f3f4] p-8 border-l-8 border-[#D32F16]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col gap-2">
              <label className="technical-label text-xs font-bold uppercase tracking-widest text-secondary">Origin</label>
              <div className="bg-white p-4 flex items-center gap-3">
                <span className="material-symbols-outlined text-[#D32F16]">location_on</span>
                <input
                  className="w-full border-none outline-none technical-label text-sm uppercase bg-transparent"
                  placeholder="PORT OR CITY"
                  type="text"
                  value={formData.origin}
                  onChange={(e) => setFormData({ ...formData, origin: e.target.value })}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="technical-label text-xs font-bold uppercase tracking-widest text-secondary">Destination</label>
              <div className="bg-white p-4 flex items-center gap-3">
                <span className="material-symbols-outlined text-[#D32F16]">flag</span>
                <input
                  className="w-full border-none outline-none technical-label text-sm uppercase bg-transparent"
                  placeholder="PORT OR CITY"
                  type="text"
                  value={formData.destination}
                  onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="technical-label text-xs font-bold uppercase tracking-widest text-secondary">Cargo Type</label>
              <select
                className="bg-white p-4 border-none outline-none technical-label text-sm uppercase"
                value={formData.cargoType}
                onChange={(e) => setFormData({ ...formData, cargoType: e.target.value })}
              >
                <option>20' DRY CONTAINER</option>
                <option>40' HC CONTAINER</option>
                <option>LESS THAN CONTAINER</option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            className="w-full mt-6 bg-[#D32F16] text-white py-5 font-black uppercase text-xl tracking-tighter hover:bg-[#1A1C1C] transition-all"
          >
            CALCULATE FREIGHT COST
          </button>
        </form>
      </div>

      {/* Right column */}
      <div className="lg:col-span-5 bg-[#1A1C1C] relative min-h-[400px]">
        <img
          src={shipyardImg}
          alt="Industrial shipyard"
          className="absolute inset-0 w-full h-full object-cover grayscale opacity-60 mix-blend-luminosity"
        />
        <div className="absolute bottom-10 left-10 right-10">
          <div className="bg-white/10 backdrop-blur-md p-6 border-l-4 border-[#D32F16] text-white">
            <div className="technical-label text-xs font-bold uppercase tracking-widest text-[#D32F16] mb-2">
              Live Network Update
            </div>
            <div className="text-2xl font-black uppercase tracking-tighter">
              Rotterdam Terminal Efficiency +14%
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
