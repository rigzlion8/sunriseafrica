import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Programs from "@/components/Programs";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Contact />
      <Footer />

      {/* Structured data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "School",
            name: "Sunrise of Africa School",
            slogan: "Strive for excellence, Trust in God",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Kyangombe area, off EPZ Road",
              addressLocality: "Kitengela",
              addressCountry: "KE",
            },
            telephone: ["+254702080951", "+254759978586", "+254720569344"],
            email: "sunriseofafricaschool@gmail.com",
          }),
        }}
      />
    </main>
  );
};

export default Index;
