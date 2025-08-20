import { Facebook, Instagram, Linkedin, MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import logoGif from "@assets/LVLOGO_1755721165632.gif";

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-4 mb-4">
              <img 
                src={logoGif} 
                alt="LV Solutions Logo" 
                className="h-12 w-auto"
                style={{
                  filter: "drop-shadow(0 0 10px rgba(249, 115, 22, 0.3))"
                }}
              />
              <span className="text-2xl font-bold">LV Solutions</span>
            </div>
            <p className="text-slate-400 mb-4 max-w-md">
              Especialistas em Drywall e Steel Frame, oferecendo soluções completas em construção a seco com qualidade e excelência.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="text-slate-400 hover:text-primary-500 transition-colors duration-300"
                data-testid="footer-facebook"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="#" 
                className="text-slate-400 hover:text-primary-500 transition-colors duration-300"
                data-testid="footer-instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="#" 
                className="text-slate-400 hover:text-primary-500 transition-colors duration-300"
                data-testid="footer-linkedin"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="#" 
                className="text-slate-400 hover:text-primary-500 transition-colors duration-300"
                data-testid="footer-whatsapp"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Serviços</h3>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#" className="hover:text-primary-500 transition-colors duration-300">Drywall</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors duration-300">Steel Frame</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors duration-300">Detalhes Lineares</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors duration-300">Detalhes Pontuais</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Contato</h3>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-center">
                <Phone className="mr-2 h-4 w-4 text-primary-500" />
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-2 h-4 w-4 text-primary-500" />
                <span>contato@lvsolutions.com.br</span>
              </li>
              <li className="flex items-center">
                <MapPin className="mr-2 h-4 w-4 text-primary-500" />
                <span>São Paulo, SP</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
          <p>&copy; 2024 LV Solutions. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
