const metrics = [
  { value: '120+', label: 'Active Countries', red: true },
  { value: '99.9%', label: 'Reliability Rating', red: false },
  { value: '4.2M', label: 'TEU Annual Vol.', red: true },
  { value: '24/7', label: 'NOC Operations', red: false },
];

const MetricsStrip = () => (
  <section className="bg-[#1A1C1C] py-12 px-10 border-y-4 border-[#D32F16]">
    <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
      {metrics.map(({ value, label, red }) => (
        <div key={label} className="text-center md:text-left">
          <div className={`text-5xl font-black tracking-tighter ${red ? 'text-[#D32F16]' : 'text-white'}`}>
            {value}
          </div>
          <div className="technical-label text-xs text-white/60 uppercase tracking-widest mt-2">
            {label}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default MetricsStrip;
