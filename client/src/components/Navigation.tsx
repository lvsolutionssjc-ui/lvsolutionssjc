import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoGif from "@assets/LVLOGO_1755721165632.gif";

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <img 
              src={logoGif} 
              alt="LV Solutions Logo" 
              className="h-10 w-auto"
              style={{
                filter: "drop-shadow(0 0 10px rgba(249, 115, 22, 0.3))"
              }}
            />
            <span className="text-xl font-bold">LV Solutions</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-slate-300 hover:text-primary-500 transition-colors duration-300"
              data-testid="nav-home"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="text-slate-300 hover:text-primary-500 transition-colors duration-300"
              data-testid="nav-services"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-slate-300 hover:text-primary-500 transition-colors duration-300"
              data-testid="nav-about"
            >
              Sobre
            </button>
            <Button
              onClick={() => scrollToSection('quote')}
              className="bg-primary-500 hover:bg-primary-600 text-white"
              data-testid="nav-quote"
            >
              Orçamento
            </Button>
          </div>
          
          <button
            className="md:hidden text-slate-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <button 
              onClick={() => scrollToSection('home')}
              className="block text-slate-300 hover:text-primary-500 transition-colors duration-300"
              data-testid="mobile-nav-home"
            >
              Início
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="block text-slate-300 hover:text-primary-500 transition-colors duration-300"
              data-testid="mobile-nav-services"
            >
              Serviços
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="block text-slate-300 hover:text-primary-500 transition-colors duration-300"
              data-testid="mobile-nav-about"
            >
              Sobre
            </button>
            <Button
              onClick={() => scrollToSection('quote')}
              className="bg-primary-500 hover:bg-primary-600 text-white w-full"
              data-testid="mobile-nav-quote"
            >
              Orçamento
            </Button>
          </div>
        )}
      </div>
    </nav>
  );
}
