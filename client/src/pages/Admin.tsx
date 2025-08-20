import { useState } from "react";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdminLogin from "@/components/AdminLogin";
import AdminDashboard from "@/components/AdminDashboard";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  if (isAuthenticated) {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-md mx-auto px-4"
      >
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-8">
          <div className="mb-6">
            <Shield className="h-16 w-16 text-primary-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold mb-2">Área Administrativa</h1>
            <p className="text-slate-400">
              Acesse o painel de controle para gerenciar leads e orçamentos.
            </p>
          </div>
          
          <Button
            onClick={() => setShowLogin(true)}
            className="w-full bg-primary-500 hover:bg-primary-600 text-white"
            data-testid="button-show-login"
          >
            Fazer Login
          </Button>
        </div>
      </motion.div>

      <AdminLogin
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onSuccess={handleLoginSuccess}
      />
    </div>
  );
}
