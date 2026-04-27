import { ArrowUpRight, Atom, BookOpen } from "lucide-react";
import stemImg from "@/assets/program-stem.jpg";
import socialImg from "@/assets/program-social.jpg";

const programs = [
  {
    icon: Atom,
    title: "STEM Pathway",
    tag: "Science • Tech • Engineering • Math",
    desc: "Hands-on labs, problem-solving and innovation. Designed for future engineers, doctors, scientists and tech leaders.",
    img: stemImg,
    subjects: ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Studies"],
  },
  {
    icon: BookOpen,
    title: "Social Sciences",
    tag: "Humanities • Languages • Business",
    desc: "Critical thinking, communication and global awareness. Shaping tomorrow's lawyers, educators, entrepreneurs and changemakers.",
    img: socialImg,
    subjects: ["History", "Geography", "Business", "CRE", "Languages"],
  },
];

const Programs = () => {
  return (
    <section id="programs" className="py-24 sm:py-32 bg-gradient-forest text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 80%, hsl(var(--secondary)) 0%, transparent 50%)" }} />

      <div className="container relative">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-amber">Our Programs</p>
            <h2 className="mt-3 font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-tight">
              Two pathways.<br />
              <span className="text-amber">Endless possibilities.</span>
            </h2>
          </div>
          <p className="max-w-md text-white/80">
            Choose the path that matches your child's passion. Both pathways deliver world-class teaching with our signature character formation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {programs.map((p) => (
            <article
              key={p.title}
              className="group relative rounded-3xl overflow-hidden bg-white/5 backdrop-blur border border-white/10 hover:border-amber/50 transition-smooth"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={p.img}
                  alt={`${p.title} program at Sunrise of Africa School`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                  loading="lazy"
                  width={1024}
                  height={1024}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
                <div className="absolute top-5 left-5 h-12 w-12 rounded-2xl bg-gradient-sunrise flex items-center justify-center shadow-glow">
                  <p.icon className="h-6 w-6 text-white" />
                </div>
                <ArrowUpRight className="absolute top-6 right-6 h-7 w-7 text-white/70 group-hover:text-amber group-hover:rotate-45 transition-smooth" />
              </div>
              <div className="p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-amber">{p.tag}</p>
                <h3 className="mt-2 font-display font-extrabold text-3xl">{p.title}</h3>
                <p className="mt-3 text-white/80 leading-relaxed">{p.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {p.subjects.map((s) => (
                    <span key={s} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;