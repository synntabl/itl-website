const services = [
  {
    icon: 'train',
    title: 'Rail Container Transportation',
    desc: 'Cross-continental heavy-load corridors connecting major industrial hubs with zero-latency scheduling.',
  },
  {
    icon: 'local_shipping',
    title: 'Road Logistics & Drayage',
    desc: 'Precision last-mile delivery and regional hauling utilizing the industry\'s most modern fleet assets.',
  },
  {
    icon: 'flight_takeoff',
    title: 'International Air Freight',
    desc: 'Priority cargo solutions for time-critical assets. Global reach with Tier-1 carrier priority.',
  },
];

const ServicesGrid = () => (
  <section id="services" className="py-24 px-10 bg-white">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <span className="technical-label text-sm font-bold uppercase tracking-[0.3em] text-[#D32F16]">
            Service Infrastructure
          </span>
          <h2 className="text-6xl font-black uppercase tracking-tighter mt-4 leading-none text-[#1A1C1C]">
            Global Intermodal Solutions.
          </h2>
        </div>
        <div className="technical-label text-xs uppercase tracking-widest text-secondary font-medium">
          [ SCALABLE ARCHITECTURE ]
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1">
        {services.map((s) => (
          <div
            key={s.title}
            className="group bg-[#f3f3f4] p-10 hover:bg-[#1A1C1C] transition-colors duration-200"
          >
            <span className="material-symbols-outlined text-4xl text-[#D32F16] group-hover:text-white mb-8 block">
              {s.icon}
            </span>
            <h3 className="text-3xl font-black uppercase tracking-tighter mb-4 group-hover:text-white transition-colors">
              {s.title}
            </h3>
            <p className="technical-label text-sm text-secondary group-hover:text-white/70 mb-8 leading-relaxed">
              {s.desc}
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 technical-label text-xs font-bold uppercase tracking-widest text-[#D32F16] border-b-2 border-[#D32F16] pb-1"
            >
              Technical Specs <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesGrid;
