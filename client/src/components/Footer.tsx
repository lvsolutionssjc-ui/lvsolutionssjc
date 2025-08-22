import { motion } from "framer-motion";
import { ExternalLink, Code, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Empresa */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-50">LV Solutions</h3>
            <p className="text-slate-400">
              Especialistas em Drywall e Steel Frame com excelência em acabamento e pontualidade na entrega.
            </p>
            <div className="text-slate-400">
              <p>📱 WhatsApp: (12) 98709-8089</p>
              <p>📧 contato@lvsolutions.com.br</p>
            </div>
          </div>

          {/* Serviços */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-50">Nossos Serviços</h3>
            <ul className="space-y-2 text-slate-400">
              <li>• Drywall Residencial e Comercial</li>
              <li>• Steel Frame</li>
              <li>• Detalhes Lineares</li>
              <li>• Detalhes Pontuais</li>
              <li>• Isolamento Acústico</li>
              <li>• Forros Decorativos</li>
            </ul>
          </div>

          {/* Contato e Horários */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-50">Atendimento</h3>
            <div className="text-slate-400 space-y-2">
              <p>🕒 Segunda a Sexta: 8h às 18h</p>
              <p>🕒 Sábado: 8h às 12h</p>
              <p>📍 Região Metropolitana de São Paulo</p>
              <p>🚚 Atendemos todo o Estado de SP</p>
            </div>
          </div>
        </div>

        {/* Linha divisória */}
        <div className="border-t border-slate-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="text-slate-400 text-sm">
              © {new Date().getFullYear()} LV Solutions. Todos os direitos reservados.
            </div>

            {/* Créditos do Desenvolvedor */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-2 text-slate-400 hover:text-primary-400 transition-colors duration-300"
            >
              <div className="flex items-center space-x-1">
                <Code className="h-4 w-4" />
                <span className="text-sm">Desenvolvido com</span>
                <Heart className="h-4 w-4 text-red-400" />
                <span className="text-sm">por</span>
              </div>
              <a 
                href="https://www.arckanecodex.com.br" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-1 font-semibold hover:text-primary-300 transition-colors duration-300"
                data-testid="link-developer"
              >
                <span>Arckane Codex ®</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}