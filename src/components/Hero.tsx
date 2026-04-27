import { ArrowRight, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-students.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0 -z-10">
        <img src={heroImg} alt="Students of Sunrise of Africa School in classroom at sunrise" className="w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-radial-glow)" }} />
      </div>

      <div className="container relative z-10 grid lg:grid-cols-12 gap-10 items-center py-16">
        <div className="lg:col-span-7 text-white animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-sm px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]">
            <Sparkles className="h-3.5 w-3.5 text-amber" />
            Enroll Now • Intake Ongoing
          </span>
          <h1 className="mt-6 font-display font-black text-5xl sm:text-6xl lg:text-7xl leading-[1.05] text-primary drop-shadow-[0_2px_16px_rgba(0,0,0,0.3)]">
            Senior School<br />
            <span className="text-amber">Admissions Open</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg sm:text-xl leading-relaxed text-primary/90 drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)]">
            Now enrolling for next term in a supportive, high-achieving environment — where your child <span className="font-semibold text-amber">thrives and excels.</span>
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-sunrise px-7 py-4 text-base font-bold text-white shadow-glow hover:scale-105 transition-smooth"
            >
              Enroll Now
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-smooth" />
            </a>
            <a
              href="#programs"
              className="inline-flex items-center gap-2 rounded-full border-2 border-primary/50 backdrop-blur-sm bg-primary/10 px-7 py-4 text-base font-bold text-primary hover:bg-primary/20 transition-smooth"
            >
              Explore Programs
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { k: "100%", v: "Focused Learning" },
              { k: "2", v: "Pathways" },
              { k: "★★★★★", v: "Top Facilities" },
            ].map((s) => (
              <div key={s.v} className="border-l-2 border-primary pl-4">
                <p className="font-display font-extrabold text-2xl text-primary">{s.k}</p>
                <p className="text-xs text-primary/80 mt-1">{s.v}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Floating motto card */}
        <div className="lg:col-span-5 hidden lg:block animate-fade-up" style={{ animationDelay: "0.2s" }}>
          <div className="relative ml-auto max-w-sm">
            <div className="absolute -inset-4 bg-gradient-sunrise rounded-3xl blur-2xl opacity-40" />
            <div className="relative rounded-3xl bg-white/95 backdrop-blur p-8 shadow-glow">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-2xl bg-gradient-sunrise flex items-center justify-center">
                  <Sparkles className="h-6 w-6 text-white" />
                </div>
                <p className="text-xs font-bold uppercase tracking-widest text-secondary">Our Motto</p>
              </div>
              <p className="font-display font-extrabold text-3xl text-primary leading-tight">
                Strive for excellence,<br />
                <span className="text-secondary">Trust in God.</span>
              </p>
              <div className="mt-6 pt-6 border-t border-border space-y-3">
                {["Exceptional Education", "Character & Leadership Growth", "Well-Equipped Facilities"].map((f) => (
                  <div key={f} className="flex items-center gap-3 text-sm text-primary">
                    <span className="h-6 w-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center font-bold text-xs">✓</span>
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* decorative bottom curve */}
      <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
