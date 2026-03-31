const CtaSection = () => (
  <section className="bg-[#D32F16] py-32 px-10 relative overflow-hidden">
    <div className="absolute inset-0 diagonal-accent opacity-10"></div>
    <div className="max-w-7xl mx-auto flex flex-col items-center text-center relative z-10">
      <h2 className="text-white text-6xl md:text-9xl font-black uppercase tracking-tighter leading-none mb-12">
        DEPLOY<br />YOUR FREIGHT.
      </h2>
      <div className="flex flex-col md:flex-row gap-6 w-full max-w-2xl">
        <button className="flex-1 bg-white text-[#1A1C1C] py-6 px-10 font-black uppercase tracking-tighter text-2xl hover:bg-[#1A1C1C] hover:text-white transition-all">
          START QUOTING
        </button>
        <button className="flex-1 border-4 border-white text-white py-6 px-10 font-black uppercase tracking-tighter text-2xl hover:bg-white hover:text-[#D32F16] transition-all">
          CONSULT ANALYST
        </button>
      </div>
    </div>
  </section>
);

export default CtaSection;
