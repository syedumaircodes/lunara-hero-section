import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";

const App = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="relative min-h-[100dvh] w-full overflow-x-hidden text-[#1a1a1a] flex flex-col bg-[#f5f2ed]">
        {/* 1. BACKGROUND IMAGE LAYER — responsive focal point */}
        <div
          className="absolute inset-0 z-0 bg-no-repeat bg-cover"
          style={{
            backgroundImage: `url(/hero.png)`,
            // On mobile: center-top to keep subject visible
            // On md+: shift right to make room for left text
            // On lg+: center for wide screens
            backgroundPosition: "center top",
          }}
        />

        {/* Responsive background position via inline media-query equivalent using CSS classes */}
        <style>{`
          @media (min-width: 768px) {
            .hero-bg { background-position: 70% center !important; }
          }
          @media (min-width: 1280px) {
            .hero-bg { background-position: center center !important; }
          }
        `}</style>

        {/* Re-apply responsive bg with the class for targeting */}
        <div
          className="hero-bg absolute inset-0 z-0 bg-no-repeat bg-cover"
          style={{
            backgroundImage: `url(/hero.png)`,
            backgroundPosition: "center top",
          }}
        />

        {/* Gradient overlay: heavier at bottom on mobile, left-heavy on desktop */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#f5f2ed] via-[#f5f2ed]/60 to-transparent sm:bg-gradient-to-t sm:from-[#f5f2ed] sm:via-[#f5f2ed]/40 sm:to-transparent md:bg-gradient-to-r md:from-[#f5f2ed] md:via-[#f5f2ed]/80 md:to-transparent lg:via-[#f5f2ed]/60" />

        {/* 2. NAVIGATION */}
        <nav className="relative z-20 flex items-center justify-between px-5 py-6 sm:px-8 md:px-12 lg:px-20 md:py-8">
          <div className="text-xl md:text-2xl font-serif tracking-[0.23em] uppercase">
            Lunara
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-6 lg:space-x-10 text-[10px] lg:text-[11px] font-bold tracking-[0.15em] uppercase text-gray-700">
            <a href="#" className="hover:text-black transition-colors">
              Mattresses
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Bedding
            </a>
            <a href="#" className="hover:text-black transition-colors">
              Pillows
            </a>
            <a href="#" className="hover:text-black transition-colors">
              About
            </a>
          </div>

          <div className="flex items-center space-x-5">
            <div className="hidden sm:block text-[10px] lg:text-[11px] font-bold tracking-[0.15em] uppercase cursor-pointer">
              Cart (0)
            </div>
            {/* Mobile: cart + hamburger */}
            <div className="sm:hidden text-[10px] font-bold tracking-[0.15em] uppercase cursor-pointer">
              Cart (0)
            </div>
            <button
              className="md:hidden p-1 z-30"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="md:hidden relative z-20 flex flex-col space-y-5 px-5 py-6 bg-[#f5f2ed]/95 backdrop-blur-sm border-t border-black/10">
            {["Mattresses", "Bedding", "Pillows", "About"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[11px] font-bold tracking-[0.2em] uppercase text-gray-700 hover:text-black transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
        )}

        {/* 3. HERO CONTENT */}
        <main className="relative z-10 grow grid grid-cols-1 lg:grid-cols-12 gap-6 px-5 sm:px-8 md:px-12 lg:px-20 pt-6 sm:pt-10 md:pt-16 pb-16 sm:pb-20 md:pb-24 items-end sm:items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col items-start text-left">
            <p className="uppercase tracking-[0.3em] md:tracking-[0.4em] text-[9px] md:text-[10px] font-bold mb-4 md:mb-6 text-gray-500">
              Sleep Elevated
            </p>

            <h1 className="text-[clamp(2.4rem,8vw,5.5rem)] font-serif leading-[1.05] mb-5 md:mb-8 -ml-0.5">
              Better sleep <br className="hidden xs:block" />
              changes <br className="hidden xs:block" />
              everything
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-[34ch] sm:max-w-sm mb-7 md:mb-12 leading-relaxed">
              Premium mattresses and bedding, thoughtfully designed for the rest
              you deserve.
            </p>

            <div className="flex flex-col xs:flex-row sm:flex-row items-stretch xs:items-center sm:items-center gap-5 sm:gap-0 sm:space-x-10 w-full xs:w-auto sm:w-auto">
              <button className="bg-[#2d3a4b] text-white px-7 sm:px-8 md:px-10 py-3.5 sm:py-4 md:py-5 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-[#1e2733] transition-all shadow-xl text-center">
                Shop Mattresses
              </button>
              <button className="group flex items-center justify-center xs:justify-start space-x-3 text-[10px] font-bold tracking-[0.2em] uppercase border-b border-gray-400 pb-1 hover:border-black transition-all sm:ml-0">
                <span>Shop Bedding</span>
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>
          </div>
        </main>
      </div>
    </>
  );
};

export default App;
