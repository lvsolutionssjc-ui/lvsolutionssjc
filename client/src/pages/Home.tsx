import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import QuoteForm from "@/components/QuoteForm";
import Footer from "@/components/Footer";
import ImagePreloader from "@/components/ImagePreloader";
import { useState } from "react";
import v1Image from "@assets/v1_1755721912277.png";
import v2Image from "@assets/v2_1755721913741.png";

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Precarregar apenas as imagens (vídeos são carregados sob demanda)
  const imagesToPreload = [v1Image, v2Image];

  return (
    <ImagePreloader 
      images={imagesToPreload}
      onComplete={() => setIsLoaded(true)}
    >
      <div className="min-h-screen bg-slate-900 text-slate-50">
        <Navigation />
        <Hero />
        <Services />
        <About />
        <QuoteForm />
        <Footer />
      </div>
    </ImagePreloader>
  );
}
