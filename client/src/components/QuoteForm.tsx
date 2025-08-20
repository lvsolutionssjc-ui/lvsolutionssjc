import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Send, Upload, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useCreateLead } from "@/hooks/useLeads";
import { formatPhoneNumber } from "@/lib/utils";

const quoteSchema = z.object({
  fullName: z.string().min(2, "Nome completo é obrigatório"),
  whatsapp: z.string().min(10, "WhatsApp é obrigatório"),
  serviceType: z.string().min(1, "Selecione o tipo de serviço"),
  squareFootage: z.string().optional(),
  additionalDetails: z.string().optional(),
});

type QuoteFormData = z.infer<typeof quoteSchema>;

export default function QuoteForm() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const createLead = useCreateLead();

  const form = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      fullName: "",
      whatsapp: "",
      serviceType: "",
      squareFootage: "",
      additionalDetails: "",
    },
  });

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const maxSize = 10 * 1024 * 1024; // 10MB
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      
      if (file.size > maxSize) {
        alert('Arquivo muito grande. Máximo permitido: 10MB');
        return;
      }
      
      if (!allowedTypes.includes(file.type)) {
        alert('Tipo de arquivo não permitido. Use PDF, JPG ou PNG.');
        return;
      }
      
      setSelectedFile(file);
    }
  };

  const onSubmit = async (data: QuoteFormData) => {
    const formData = new FormData();
    
    // Garantir que todos os campos obrigatórios estejam presentes
    formData.append('fullName', data.fullName || '');
    formData.append('whatsapp', data.whatsapp || '');
    formData.append('serviceType', data.serviceType || '');
    
    // Campos opcionais
    if (data.squareFootage) formData.append('squareFootage', data.squareFootage);
    if (data.additionalDetails) formData.append('additionalDetails', data.additionalDetails);
    
    if (selectedFile) {
      formData.append('projectFile', selectedFile);
    }

    try {
      await createLead.mutateAsync(formData);
      setIsSuccess(true);
      form.reset();
      setSelectedFile(null);
      
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  return (
    <section id="quote" className="py-20 bg-gradient-to-b from-slate-800 to-slate-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-50 to-primary-400">
              Solicite seu Orçamento
            </span>
          </h2>
          <p className="text-xl text-slate-300">
            Preencha o formulário abaixo e receba um orçamento personalizado em até 24 horas
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-700/50 p-8"
        >
          {isSuccess ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <CheckCircle className="h-16 w-16 text-green-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-slate-50 mb-2">Solicitação Enviada!</h3>
              <p className="text-slate-300">Entraremos em contato em breve.</p>
            </motion.div>
          ) : (
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Nome Completo */}
                  <FormField
                    control={form.control}
                    name="fullName"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel className="text-slate-300">Nome Completo *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field}
                            placeholder="Digite seu nome completo"
                            className="bg-slate-700/50 border-slate-600 text-slate-50 placeholder-slate-400 focus:ring-primary-500 focus:border-primary-500"
                            data-testid="input-full-name"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* WhatsApp */}
                  <FormField
                    control={form.control}
                    name="whatsapp"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-300">WhatsApp *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field}
                            onChange={(e) => {
                              const formatted = formatPhoneNumber(e.target.value);
                              field.onChange(formatted);
                            }}
                            placeholder="(00) 00000-0000"
                            maxLength={15}
                            className="bg-slate-700/50 border-slate-600 text-slate-50 placeholder-slate-400 focus:ring-primary-500 focus:border-primary-500"
                            data-testid="input-whatsapp"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Tipo de Serviço */}
                  <FormField
                    control={form.control}
                    name="serviceType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-300">Tipo de Serviço *</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger 
                              className="bg-slate-700/50 border-slate-600 text-slate-50 focus:ring-primary-500 focus:border-primary-500"
                              data-testid="select-service-type"
                            >
                              <SelectValue placeholder="Selecione o serviço" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="drywall">Drywall</SelectItem>
                            <SelectItem value="steel-frame">Steel Frame</SelectItem>
                            <SelectItem value="linear-details">Detalhes Lineares</SelectItem>
                            <SelectItem value="spot-details">Detalhes Pontuais</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Metragem */}
                  <FormField
                    control={form.control}
                    name="squareFootage"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-300">Metragem Quadrada (m²)</FormLabel>
                        <FormControl>
                          <Input 
                            {...field}
                            type="number"
                            min="1"
                            step="0.1"
                            placeholder="Ex: 150.5"
                            className="bg-slate-700/50 border-slate-600 text-slate-50 placeholder-slate-400 focus:ring-primary-500 focus:border-primary-500"
                            data-testid="input-square-footage"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Upload de Arquivo */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-slate-300">
                      Arquivo do Projeto (opcional)
                    </label>
                    <div className="relative">
                      <input 
                        type="file" 
                        onChange={handleFileChange}
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        data-testid="input-project-file"
                      />
                      <div className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 border-dashed rounded-lg flex items-center justify-center text-slate-400 hover:border-primary-500 transition-colors duration-300">
                        <Upload className="mr-2 h-4 w-4" />
                        <span>
                          {selectedFile ? selectedFile.name : "Clique para selecionar arquivo"}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500">Formatos aceitos: PDF, JPG, PNG (máx. 10MB)</p>
                  </div>

                  {/* Detalhes Adicionais */}
                  <FormField
                    control={form.control}
                    name="additionalDetails"
                    render={({ field }) => (
                      <FormItem className="md:col-span-2">
                        <FormLabel className="text-slate-300">Detalhes Adicionais da Obra</FormLabel>
                        <FormControl>
                          <Textarea 
                            {...field}
                            rows={4}
                            placeholder="Descreva detalhes específicos do seu projeto, localização, prazo desejado, etc."
                            className="bg-slate-700/50 border-slate-600 text-slate-50 placeholder-slate-400 resize-none focus:ring-primary-500 focus:border-primary-500"
                            data-testid="textarea-additional-details"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Submit Button */}
                <div className="text-center">
                  <Button 
                    type="submit"
                    disabled={createLead.isPending}
                    className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white px-8 py-4 text-lg font-semibold shadow-2xl transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    data-testid="button-submit-quote"
                  >
                    <Send className="mr-2 h-5 w-5" />
                    {createLead.isPending ? "Enviando..." : "Enviar Solicitação"}
                  </Button>
                </div>
              </form>
            </Form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
