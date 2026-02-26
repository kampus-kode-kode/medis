import { Link, useLocation } from "react-router-dom";
import { Activity, Menu, X } from "lucide-react";
import AudioPlayer from "./AudioPlayer";
import { useState } from "react";

const navItems = [
  { path: "/", label: "Beranda" },
  { path: "/persiapan", label: "Persiapan" },
  { path: "/pelaksanaan", label: "Pelaksanaan" },
  { path: "/evaluasi", label: "Evaluasi" },
];

const Navbar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">

        {/* Logo + Title */}
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-foreground"
        >
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg hero-gradient flex items-center justify-center">
            <Activity
              size={18}
              className="text-primary-foreground sm:w-5 sm:h-5"
            />
          </div>

          {/* Responsive Title */}
          <span className="text-base sm:text-lg md:text-xl tracking-tight">
            MuscleRhythm Care
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${location.pathname === item.path
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-2 sm:gap-3">
          <AudioPlayer />

          {/* Mobile Menu Button */}
          <button
            className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg hover:bg-muted transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <nav className="md:hidden border-t border-border bg-card p-4 flex flex-col gap-1 animate-fade-in">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`px-4 py-3 rounded-lg text-sm font-medium transition-colors ${location.pathname === item.path
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;