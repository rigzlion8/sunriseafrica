import logo from "@/assets/sunrise-logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Sunrise of Africa School logo" className="h-10 w-10" width={40} height={40} loading="lazy" />
            <div>
              <p className="font-display font-extrabold tracking-tight">SUNRISE OF AFRICA SCHOOL</p>
              <p className="text-xs text-primary-foreground/70">Strive for excellence, Trust in God</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-sm">
            <p>Call Us: <a href="tel:+254702080951" className="hover:text-amber transition-smooth">0702 080 951</a> / <a href="tel:+254759978586" className="hover:text-amber transition-smooth">0759 978 586</a> / <a href="tel:+254720569344" className="hover:text-amber transition-smooth">0720 569 344</a></p>
            <p>Email: <a href="mailto:sunriseofafricaschool@gmail.com" className="hover:text-amber transition-smooth">sunriseofafricaschool@gmail.com</a></p>
          </div>
          <p className="text-sm text-primary-foreground/70">
            © {new Date().getFullYear()} Sunrise of Africa School. All rights reserved.
          </p>
          <p className="text-xs text-primary-foreground/50">
            Powered by <a href="https://maishatech.co.ke" target="_blank" rel="noopener noreferrer" className="hover:text-amber transition-smooth">Maishtech</a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;