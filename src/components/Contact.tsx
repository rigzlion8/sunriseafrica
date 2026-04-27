import { Mail, MapPin, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-24 sm:py-32 bg-background relative overflow-hidden">
      <div className="container">
        <div className="relative rounded-[2.5rem] bg-gradient-forest p-1 shadow-glow overflow-hidden">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-secondary/30 rounded-full blur-3xl" />
          <div className="relative rounded-[2.3rem] bg-gradient-forest p-10 sm:p-16">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="text-white">
                <span className="inline-flex items-center gap-2 rounded-full bg-amber/20 border border-amber/40 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber">
                  Intake Ongoing
                </span>
                <h2 className="mt-6 font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-tight text-amber">
                  Begin your<br />
                  child's journey today.
                </h2>
                <p className="mt-6 text-lg text-white/80 max-w-md">
                  Visit our campus or call us to book a tour. Our admissions team is ready to walk you through enrollment.
                </p>

                <div id="location" className="mt-10 space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-sunrise flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-amber">Location</p>
                      <p className="text-white font-semibold mt-1">Kitengela, Kyangombe area</p>
                      <p className="text-white/70 text-sm">Off EPZ Road</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-sunrise flex items-center justify-center flex-shrink-0">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-amber">Call Us</p>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-white font-semibold">
                        <a href="tel:+254702080951" className="hover:text-amber transition-smooth">0702 080 951</a>
                        <span className="text-white/40">/</span>
                        <a href="tel:+254759978586" className="hover:text-amber transition-smooth">0759 978 586</a>
                        <span className="text-white/40">/</span>
                        <a href="tel:+254720569344" className="hover:text-amber transition-smooth">0720 569 344</a>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-2xl bg-gradient-sunrise flex items-center justify-center flex-shrink-0">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-amber">Email</p>
                      <a href="mailto:sunriseofafricaschool@gmail.com" className="text-white font-semibold mt-1 inline-block hover:text-amber transition-smooth break-all">
                        sunriseofafricaschool@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enrollment form card */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  window.location.href = "tel:+254702080951";
                }}
                className="rounded-3xl bg-white p-8 sm:p-10 shadow-glow"
              >
                <h3 className="font-display font-extrabold text-2xl text-primary">Request Admission Info</h3>
                <p className="mt-2 text-sm text-muted-foreground">Fill in your details — we'll get back to you within 24 hours.</p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="parent" className="text-xs font-bold uppercase tracking-wider text-primary">Parent / Guardian Name</label>
                    <input id="parent" required type="text" className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary transition-smooth" placeholder="Jane Doe" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-primary">Phone Number</label>
                    <input id="phone" required type="tel" className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary transition-smooth" placeholder="07XX XXX XXX" />
                  </div>
                  <div>
                    <label htmlFor="pathway" className="text-xs font-bold uppercase tracking-wider text-primary">Preferred Pathway</label>
                    <select id="pathway" className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-secondary transition-smooth">
                      <option>STEM Pathway</option>
                      <option>Social Sciences</option>
                      <option>Not sure yet</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="mt-2 w-full rounded-xl bg-gradient-sunrise py-4 text-base font-bold text-white shadow-glow hover:scale-[1.02] transition-smooth"
                  >
                    Enroll Now →
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
