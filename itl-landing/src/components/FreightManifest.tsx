const rows = [
  { id: 'ITL-992-RAIL', origin: 'Shanghai Terminal', destination: 'Duisburg Hub', transit: '14 Days', reliability: '98.4%' },
  { id: 'ITL-104-AIR', origin: 'Frankfurt Intl', destination: 'JFK New York', transit: '12 Hours', reliability: '99.1%' },
  { id: 'ITL-441-SEA', origin: 'Port of Busan', destination: 'Rotterdam Europort', transit: '28 Days', reliability: '96.8%' },
];

const FreightManifest = () => (
  <section id="manifest" className="py-24 px-10 bg-white">
    <div className="max-w-7xl mx-auto overflow-x-auto">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-3xl font-black uppercase tracking-tighter">Live Freight Manifest</h3>
        <div className="bg-[#f3f3f4] px-4 py-2 technical-label text-[10px] font-bold uppercase tracking-widest flex items-center gap-2">
          <span className="w-2 h-2 bg-[#D32F16] animate-pulse rounded-full"></span> SYSTEM ONLINE
        </div>
      </div>

      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-[#D32F16] text-white">
            {['Route ID', 'Origin', 'Destination', 'Transit Time', 'Reliability Index', 'Action'].map((h) => (
              <th key={h} className="p-4 technical-label text-[10px] font-bold uppercase tracking-[0.2em]">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="technical-label text-xs font-medium uppercase text-secondary">
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-[#eeeeee] hover:bg-[#f3f3f4] transition-colors">
              <td className="p-6 font-bold text-[#1A1C1C]">{row.id}</td>
              <td className="p-6">{row.origin}</td>
              <td className="p-6">{row.destination}</td>
              <td className="p-6">{row.transit}</td>
              <td className="p-6 text-[#D32F16]">{row.reliability}</td>
              <td className="p-6">
                <button className="text-[#D32F16] font-bold border-b-2 border-[#D32F16]">RESERVE SLOT</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
);

export default FreightManifest;
