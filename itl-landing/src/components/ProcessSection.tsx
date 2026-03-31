import warehouseImg from '../assets/warehouse_abstract.jpg';

const steps = [
  { id: '01', title: 'Digital Integration', desc: 'Sync your inventory or shipment data directly into the ITL architecture via API or Portal.' },
  { id: '02', title: 'Algorithmic Routing', desc: 'Our kinetic engine calculates the optimal pathing based on cost, carbon, and clock-speed.' },
  { id: '03', title: 'Kinetic Execution', desc: 'Real-time GPS tracking and milestone automation ensure the freight never halts.' },
];

const ProcessSection = () => (
  <section id="process" className="py-24 px-10 bg-[#f3f3f4]">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <div>
          <h2 className="text-5xl font-black uppercase tracking-tighter mb-12 text-[#1A1C1C]">The ITL Manifest Flow.</h2>
          <div className="space-y-16">
            {steps.map((step) => (
              <div key={step.id} className="flex gap-8 group">
                <div className="text-4xl font-black text-[#D32F16] opacity-30 group-hover:opacity-100 transition-opacity">
                  {step.id}
                </div>
                <div>
                  <h4 className="text-2xl font-black uppercase tracking-tighter mb-2 text-[#1A1C1C]">{step.title}</h4>
                  <p className="technical-label text-sm text-secondary leading-relaxed uppercase tracking-tight">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative bg-white p-2">
          <img
            src={warehouseImg}
            alt="Industrial warehouse"
            className="w-full aspect-square object-cover grayscale"
          />
          <div className="absolute inset-0 border-[16px] border-[#D32F16] -m-4 pointer-events-none opacity-50"></div>
          <div className="absolute -bottom-8 -right-8 bg-[#D32F16] text-white p-12 font-black text-4xl uppercase tracking-tighter leading-none hidden md:block">
            TRANSFORMING<br />THE MARKET
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ProcessSection;
