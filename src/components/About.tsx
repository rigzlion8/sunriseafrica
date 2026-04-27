import { GraduationCap, Heart, Trophy } from "lucide-react";

const features = [
  {
    icon: GraduationCap,
    title: "Exceptional Education",
    desc: "Rigorous academics, dedicated teachers, and a curriculum that prepares students for university and beyond.",
  },
  {
    icon: Heart,
    title: "Character & Leadership",
    desc: "Faith-rooted values shape confident, compassionate leaders ready to serve their communities.",
  },
  {
    icon: Trophy,
    title: "Well-Equipped Facilities",
    desc: "Modern science labs, libraries, sports grounds and creative spaces designed for thriving learners.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 sm:py-32 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-0" />

      <div className="container relative">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-widest text-secondary">About Sunrise</p>
          <h2 className="mt-3 font-display font-black text-4xl sm:text-5xl lg:text-6xl text-primary leading-tight">
            Ready to shape a <span className="text-secondary">bright future?</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            At Sunrise of Africa School we nurture every learner in a supportive, high-achieving environment.
            Rooted in faith and excellence, we empower students to discover their gifts, master their studies,
            and rise into the leaders Africa needs.
          </p>
        </div>

        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <article
              key={f.title}
              className="group relative rounded-3xl bg-card border border-border p-8 shadow-card hover:shadow-glow hover:-translate-y-2 transition-smooth"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="h-14 w-14 rounded-2xl bg-gradient-sunrise flex items-center justify-center shadow-soft group-hover:scale-110 transition-smooth">
                <f.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="mt-6 font-display font-bold text-xl text-primary">{f.title}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{f.desc}</p>
              <span className="absolute top-6 right-6 font-display font-black text-5xl text-muted/40">0{i + 1}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
