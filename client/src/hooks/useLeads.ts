import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import type { Lead } from '@shared/schema';

export function useLeads(page = 1, limit = 10) {
  return useQuery({
    queryKey: ['/api/leads', page, limit],
    queryFn: () => api.getLeads(page, limit),
  });
}

export function useSearchLeads(filters: {
  name?: string;
  serviceType?: string;
  status?: string;
  startDate?: string;
  endDate?: string;
}) {
  return useQuery({
    queryKey: ['/api/leads/search', filters],
    queryFn: () => api.searchLeads(filters),
    enabled: Object.values(filters).some(Boolean),
  });
}

export function useCreateLead() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: (formData: FormData) => api.createLead(formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/leads'] });
      toast({
        title: "Sucesso!",
        description: "Solicitação enviada com sucesso! Entraremos em contato em breve.",
        variant: "default",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao enviar solicitação. Tente novamente.",
        variant: "destructive",
      });
    },
  });
}

export function useUpdateLeadStatus() {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => 
      api.updateLeadStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/leads'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/stats'] });
      toast({
        title: "Status atualizado",
        description: "Status do lead atualizado com sucesso.",
      });
    },
    onError: (error: any) => {
      toast({
        title: "Erro",
        description: error.message || "Erro ao atualizar status.",
        variant: "destructive",
      });
    },
  });
}

export function useAdminStats() {
  return useQuery({
    queryKey: ['/api/admin/stats'],
    queryFn: api.getStats,
  });
}

export function useAdminLogin() {
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ username, password }: { username: string; password: string }) =>
      api.login(username, password),
    onError: (error: any) => {
      toast({
        title: "Erro de autenticação",
        description: error.message || "Credenciais inválidas.",
        variant: "destructive",
      });
    },
  });
}
