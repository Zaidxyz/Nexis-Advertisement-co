import { Menu } from "lucide-react";

function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-5">

        <div className="
          flex
          items-center
          justify-between
          px-6
          py-4
          rounded-2xl
          bg-white/5
          backdrop-blur-xl
          border
          border-white/10
        ">

          {/* Logo */}
          <div>
            <h1 className="text-2xl font-black tracking-tight">
              <span className="text-white">NEX</span>
              <span className="text-cyan-300">IS</span>
            </h1>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">

            <a
              href="#"
              className="text-slate-300 hover:text-white transition"
            >
              Services
            </a>

            <a
              href="#"
              className="text-slate-300 hover:text-white transition"
            >
              Portfolio
            </a>

            <a
              href="#"
              className="text-slate-300 hover:text-white transition"
            >
              Team
            </a>

            <a
              href="#"
              className="text-slate-300 hover:text-white transition"
            >
              Contact
            </a>

          </nav>

          {/* CTA */}
          <div className="hidden md:block">

            <button
              className="
                px-5
                py-3
                rounded-xl
                bg-cyan-400
                text-black
                font-semibold
                transition-all
                duration-300
                hover:scale-105
                hover:shadow-[0_0_30px_rgba(34,211,238,0.6)]
              "
            >
              Start Project
            </button>

          </div>

          {/* Mobile */}
          <button className="md:hidden">
            <Menu />
          </button>

        </div>

      </div>
    </header>
  );
}

export default Navbar;
