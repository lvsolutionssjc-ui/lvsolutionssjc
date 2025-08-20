import { apiRequest } from './queryClient';
import type { Lead, InsertLead } from '@shared/schema';

export const api = {
  // Lead management
  createLead: async (leadData: FormData): Promise<{ success: boolean; lead: Lead }> => {
    const response = await apiRequest('POST', '/api/orcamento', leadData);
    return response.json();
  },

  getLeads: async (page = 1, limit = 10): Promise<{ leads: Lead[]; total: number }> => {
    const response = await apiRequest('GET', `/api/leads?page=${page}&limit=${limit}`);
    return response.json();
  },

  searchLeads: async (filters: {
    name?: string;
    serviceType?: string;
    status?: string;
    startDate?: string;
    endDate?: string;
  }): Promise<Lead[]> => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    
    const response = await apiRequest('GET', `/api/leads/search?${params}`);
    return response.json();
  },

  updateLeadStatus: async (id: string, status: string): Promise<{ success: boolean; lead: Lead }> => {
    const response = await apiRequest('PUT', `/api/lead/${id}`, { status });
    return response.json();
  },

  getLeadById: async (id: string): Promise<Lead> => {
    const response = await apiRequest('GET', `/api/lead/${id}`);
    return response.json();
  },

  // Admin
  login: async (username: string, password: string): Promise<{ success: boolean; message: string }> => {
    const response = await apiRequest('POST', '/api/admin/login', { username, password });
    return response.json();
  },

  getStats: async (): Promise<{
    totalLeads: number;
    todayLeads: number;
    contactingLeads: number;
    convertedLeads: number;
  }> => {
    const response = await apiRequest('GET', '/api/admin/stats');
    return response.json();
  },

  exportCSV: async (): Promise<void> => {
    const response = await apiRequest('GET', '/api/leads/export/csv');
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'leads.csv';
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);
  },
};
