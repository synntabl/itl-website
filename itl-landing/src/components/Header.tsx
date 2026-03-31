const NAV_ITEMS = ['Network', 'Rail', 'Road', 'Air', 'Maritime', 'Logistics'];

const Header = () => (
  <header className="bg-white fixed top-0 left-0 right-0 z-50 border-b-4 border-[#D32F16] flex justify-between items-center w-full px-10 py-6">
    <div className="flex items-center gap-12">
      <div className="text-[#D32F16] font-black text-3xl tracking-tighter">ITL</div>
      <nav className="hidden md:flex gap-8 items-center">
        {NAV_ITEMS.map((item, i) => (
          i === 0 ? (
            <a
              key={item}
              href="#"
              className="text-[#D32F16] border-b-4 border-[#D32F16] pb-1 font-black uppercase tracking-tighter text-sm"
            >
              {item}
            </a>
          ) : (
            <a
              key={item}
              href="#"
              className="text-[#1A1C1C] font-medium hover:bg-[#D32F16] hover:text-white transition-colors duration-75 uppercase tracking-tighter text-sm px-2"
            >
              {item}
            </a>
          )
        ))}
      </nav>
    </div>
    <div className="flex gap-4">
      <button className="bg-[#1A1C1C] text-white px-6 py-2 font-black uppercase tracking-tighter text-sm hover:bg-[#D32F16] transition-all active:scale-95">
        TRACKING
      </button>
      <button className="bg-[#D32F16] text-white px-6 py-2 font-black uppercase tracking-tighter text-sm hover:bg-[#1A1C1C] transition-all active:scale-95">
        GET QUOTE
      </button>
    </div>
  </header>
);

export default Header;
