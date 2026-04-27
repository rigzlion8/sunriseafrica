import { Sun } from "lucide-react";
import logo from "@/assets/sunrise-logo.png";

const Navbar = () => {
  return (
    <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/50">
      <div className="container flex items-center justify-between py-4">
        <a href="#home" className="flex items-center gap-3">
          <img src={logo} alt="Sunrise of Africa School logo" className="h-10 w-10 animate-float-sun" width={40} height={40} />
          <div className="leading-tight">
            <p className="font-display font-extrabold text-primary text-sm sm:text-base tracking-tight">SUNRISE OF AFRICA</p>
            <p className="text-[10px] sm:text-xs text-muted-foreground font-medium">Strive for excellence, Trust in God</p>
          </div>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#about" className="text-foreground/80 hover:text-primary transition-smooth">About</a>
          <a href="#programs" className="text-foreground/80 hover:text-primary transition-smooth">Programs</a>
          <a href="#location" className="text-foreground/80 hover:text-primary transition-smooth">Location</a>
          <a href="#contact" className="text-foreground/80 hover:text-primary transition-smooth">Contact</a>
        </nav>
        <a
          href="#contact"
          className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-sunrise px-5 py-2.5 text-sm font-bold text-white shadow-glow hover:scale-105 transition-smooth"
        >
          <Sun className="h-4 w-4" /> Enroll Now
        </a>
      </div>
    </header>
  );
};

export default Navbar;