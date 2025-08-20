import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-50">
      <Navigation />
      <Hero />
      <Services />
      <About />
      <QuoteForm />
      <Footer />
    </div>
  );
}
