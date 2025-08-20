import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAdminLogin } from "@/hooks/useLeads";

const loginSchema = z.object({
  username: z.string().min(1, "Usuário é obrigatório"),
  password: z.string().min(1, "Senha é obrigatória"),
});

type LoginFormData = z.infer<typeof loginSchema>;

interface AdminLoginProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AdminLogin({ isOpen, onClose, onSuccess }: AdminLoginProps) {
  const adminLogin = useAdminLogin();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    try {
      await adminLogin.mutateAsync(data);
      onSuccess();
      onClose();
      form.reset();
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-slate-800 border-slate-700 text-slate-50">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-center">Login Administrativo</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-300">Usuário</FormLabel>
                  <FormControl>
                    <Input 
                      {...field}
                      placeholder="Digite seu usuário"
                      className="bg-slate-700 border-slate-600 text-slate-50 focus:ring-primary-500 focus:border-primary-500"
                      data-testid="input-admin-username"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-slate-300">Senha</FormLabel>
                  <FormControl>
                    <Input 
                      {...field}
                      type="password"
                      placeholder="Digite sua senha"
                      className="bg-slate-700 border-slate-600 text-slate-50 focus:ring-primary-500 focus:border-primary-500"
                      data-testid="input-admin-password"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex space-x-4">
              <Button 
                type="button" 
                variant="outline"
                onClick={onClose}
                className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-700"
                data-testid="button-admin-cancel"
              >
                Cancelar
              </Button>
              <Button 
                type="submit"
                disabled={adminLogin.isPending}
                className="flex-1 bg-primary-500 hover:bg-primary-600 text-white"
                data-testid="button-admin-login"
              >
                {adminLogin.isPending ? "Entrando..." : "Entrar"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
