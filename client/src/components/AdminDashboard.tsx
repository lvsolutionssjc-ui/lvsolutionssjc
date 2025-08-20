import { useState } from "react";
import { motion } from "framer-motion";
import { useLeads, useSearchLeads, useUpdateLeadStatus, useAdminStats } from "@/hooks/useLeads";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Bell, Download, LogOut, Eye, Check, Edit, Users, Plus, Phone, FileCheck } from "lucide-react";
import { formatDateTime, getStatusColor } from "@/lib/utils";
import { api } from "@/lib/api";
import type { Lead } from "@shared/schema";

interface AdminDashboardProps {
  onLogout: () => void;
}

export default function AdminDashboard({ onLogout }: AdminDashboardProps) {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [filters, setFilters] = useState({
    name: "",
    serviceType: "",
    status: "",
    startDate: "",
    endDate: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  
  const { data: leadsData, isLoading } = useLeads(currentPage, 10);
  const { data: filteredLeads } = useSearchLeads(filters);
  const { data: stats } = useAdminStats();
  const updateLeadStatus = useUpdateLeadStatus();

  const leads = filteredLeads || leadsData?.leads || [];
  const hasFilters = Object.values(filters).some(Boolean);

  const handleStatusUpdate = async (leadId: string, newStatus: string) => {
    await updateLeadStatus.mutateAsync({ id: leadId, status: newStatus });
  };

  const handleExportCSV = async () => {
    try {
      await api.exportCSV();
    } catch (error) {
      console.error('Export error:', error);
    }
  };

  const statsData = [
    {
      title: "Total de Leads",
      value: stats?.totalLeads || 0,
      icon: Users,
      color: "text-blue-400",
      bgColor: "bg-blue-500/20",
    },
    {
      title: "Novos (Hoje)",
      value: stats?.todayLeads || 0,
      icon: Plus,
      color: "text-green-400",
      bgColor: "bg-green-500/20",
    },
    {
      title: "Em Contato",
      value: stats?.contactingLeads || 0,
      icon: Phone,
      color: "text-yellow-400",
      bgColor: "bg-yellow-500/20",
    },
    {
      title: "Convertidos",
      value: stats?.convertedLeads || 0,
      icon: FileCheck,
      color: "text-primary-400",
      bgColor: "bg-primary-500/20",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50">
      {/* Header */}
      <div className="border-b border-slate-800 p-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Dashboard Administrativo</h1>
            <p className="text-slate-400">Gerenciamento de leads e orçamentos</p>
          </div>
          <div className="flex items-center space-x-4">
            <Button
              onClick={handleExportCSV}
              className="bg-primary-500 hover:bg-primary-600 text-white"
              data-testid="button-export-csv"
            >
              <Download className="mr-2 h-4 w-4" />
              Exportar CSV
            </Button>
            <Button
              onClick={onLogout}
              variant="outline"
              className="border-slate-600 text-slate-300 hover:bg-slate-700"
              data-testid="button-logout"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {statsData.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-800 rounded-xl p-6 border border-slate-700"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-slate-400 text-sm">{stat.title}</p>
                  <p className="text-2xl font-bold text-slate-50">{stat.value}</p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <stat.icon className={`${stat.color} h-6 w-6`} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Nome</label>
              <Input
                placeholder="Buscar por nome"
                value={filters.name}
                onChange={(e) => setFilters({ ...filters, name: e.target.value })}
                className="bg-slate-700 border-slate-600 text-slate-50 placeholder-slate-400"
                data-testid="filter-name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Serviço</label>
              <Select
                value={filters.serviceType}
                onValueChange={(value) => setFilters({ ...filters, serviceType: value })}
              >
                <SelectTrigger 
                  className="bg-slate-700 border-slate-600 text-slate-50"
                  data-testid="filter-service"
                >
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Todos</SelectItem>
                  <SelectItem value="drywall">Drywall</SelectItem>
                  <SelectItem value="steel-frame">Steel Frame</SelectItem>
                  <SelectItem value="linear-details">Detalhes Lineares</SelectItem>
                  <SelectItem value="spot-details">Detalhes Pontuais</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Status</label>
              <Select
                value={filters.status}
                onValueChange={(value) => setFilters({ ...filters, status: value })}
              >
                <SelectTrigger 
                  className="bg-slate-700 border-slate-600 text-slate-50"
                  data-testid="filter-status"
                >
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Todos</SelectItem>
                  <SelectItem value="Novo">Novo</SelectItem>
                  <SelectItem value="Em contato">Em Contato</SelectItem>
                  <SelectItem value="Convertido">Convertido</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Data Inicial</label>
              <Input
                type="date"
                value={filters.startDate}
                onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
                className="bg-slate-700 border-slate-600 text-slate-50"
                data-testid="filter-start-date"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Data Final</label>
              <Input
                type="date"
                value={filters.endDate}
                onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
                className="bg-slate-700 border-slate-600 text-slate-50"
                data-testid="filter-end-date"
              />
            </div>
          </div>
        </motion.div>

        {/* Leads Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden"
        >
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-slate-700">
                  <TableHead className="text-slate-300">Nome</TableHead>
                  <TableHead className="text-slate-300">WhatsApp</TableHead>
                  <TableHead className="text-slate-300">Serviço</TableHead>
                  <TableHead className="text-slate-300">Metragem</TableHead>
                  <TableHead className="text-slate-300">Data/Hora</TableHead>
                  <TableHead className="text-slate-300">Status</TableHead>
                  <TableHead className="text-slate-300">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, index) => (
                    <TableRow key={index} className="border-slate-700">
                      <TableCell colSpan={7}>
                        <div className="skeleton h-8 w-full" />
                      </TableCell>
                    </TableRow>
                  ))
                ) : leads.length === 0 ? (
                  <TableRow className="border-slate-700">
                    <TableCell colSpan={7} className="text-center text-slate-400 py-8">
                      {hasFilters ? "Nenhum lead encontrado com os filtros aplicados" : "Nenhum lead encontrado"}
                    </TableCell>
                  </TableRow>
                ) : (
                  leads.map((lead) => (
                    <TableRow 
                      key={lead.id} 
                      className="border-slate-700 hover:bg-slate-700/50 transition-colors duration-200"
                      data-testid={`lead-row-${lead.id}`}
                    >
                      <TableCell className="text-slate-50">{lead.fullName}</TableCell>
                      <TableCell className="text-slate-300">{lead.whatsapp}</TableCell>
                      <TableCell className="text-slate-300">{lead.serviceType}</TableCell>
                      <TableCell className="text-slate-300">{lead.squareFootage || '-'}</TableCell>
                      <TableCell className="text-slate-300">{formatDateTime(lead.createdAt)}</TableCell>
                      <TableCell>
                        <Badge className={getStatusColor(lead.status)}>
                          {lead.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => setSelectedLead(lead)}
                            className="text-blue-400 hover:text-blue-300 hover:bg-blue-500/20"
                            data-testid={`button-view-lead-${lead.id}`}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleStatusUpdate(lead.id, "Convertido")}
                            disabled={lead.status === "Convertido"}
                            className="text-green-400 hover:text-green-300 hover:bg-green-500/20 disabled:opacity-50"
                            data-testid={`button-convert-lead-${lead.id}`}
                          >
                            <Check className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleStatusUpdate(lead.id, "Em contato")}
                            disabled={lead.status === "Convertido"}
                            className="text-primary-400 hover:text-primary-300 hover:bg-primary-500/20 disabled:opacity-50"
                            data-testid={`button-contact-lead-${lead.id}`}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </motion.div>
      </div>

      {/* Lead Details Modal */}
      {selectedLead && (
        <Dialog open={!!selectedLead} onOpenChange={() => setSelectedLead(null)}>
          <DialogContent className="bg-slate-800 border-slate-700 text-slate-50 max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold">Detalhes do Lead</DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-400">Nome Completo</label>
                  <p className="text-slate-50">{selectedLead.fullName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-400">WhatsApp</label>
                  <p className="text-slate-50">{selectedLead.whatsapp}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-400">Tipo de Serviço</label>
                  <p className="text-slate-50">{selectedLead.serviceType}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-400">Metragem</label>
                  <p className="text-slate-50">{selectedLead.squareFootage || 'Não informado'}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-400">Status</label>
                  <Badge className={getStatusColor(selectedLead.status)}>
                    {selectedLead.status}
                  </Badge>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-400">Data/Hora</label>
                  <p className="text-slate-50">{formatDateTime(selectedLead.createdAt)}</p>
                </div>
              </div>
              
              {selectedLead.fileName && (
                <div>
                  <label className="text-sm font-medium text-slate-400">Arquivo Enviado</label>
                  <p className="text-slate-50">{selectedLead.fileName}</p>
                </div>
              )}
              
              {selectedLead.additionalDetails && (
                <div>
                  <label className="text-sm font-medium text-slate-400">Detalhes Adicionais</label>
                  <p className="text-slate-50 bg-slate-700 p-3 rounded-lg">
                    {selectedLead.additionalDetails}
                  </p>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
