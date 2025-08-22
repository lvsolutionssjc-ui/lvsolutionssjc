import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Send, MessageCircle, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { formatPhoneNumber } from "@/lib/utils";

const quoteSchema = z.object({
  fullName: z.string().min(2, "Nome completo é obrigatório"),
  whatsapp: z.string().min(10, "WhatsApp é obrigatório"),
  serviceType: z.string().min(1, "Selecione o tipo de serviço"),
  projectLocation: z.string().min(2, "Localização do projeto é obrigatória"),
  squareFootage: z.string().optional(),
  urgency: z.string().optional(),
  additionalDetails: z.string().optional(),
});

type QuoteFormData = z.infer<typeof quoteSchema>;

export default function QuoteForm() {
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      fullName: "",
      whatsapp: "",
      serviceType: "",
      projectLocation: "",
      squareFootage: "",
      urgency: "",
      additionalDetails: "",
    },
  });

  const generateWhatsAppMessage = (data: QuoteFormData) => {
    const companyWhatsApp = "5512987098089"; // Número da empresa
    
    let message = `🏗️ *SOLICITAÇÃO DE ORÇAMENTO - LV SOLUTIONS*\n\n`;
    message += `👤 *Nome:* ${data.fullName}\n`;
    message += `📱 *WhatsApp:* ${data.whatsapp}\n`;
    message += `🔧 *Tipo de Serviço:* ${data.serviceType}\n`;
    message += `📍 *Local do Projeto:* ${data.projectLocation}\n`;
    
    if (data.squareFootage) {
      message += `📏 *Metragem:* ${data.squareFootage} m²\n`;
    }
    
    if (data.urgency) {
      const urgencyMap = {
        'low': 'Sem pressa',
        'medium': 'Normal (15-30 dias)',
        'high': 'URGENTE (até 15 dias)',
        'emergency': 'EMERGENCIAL (até 7 dias)'
      };
      message += `⏰ *Urgência:* ${urgencyMap[data.urgency as keyof typeof urgencyMap] || data.urgency}\n`;
    }
    
    if (data.additionalDetails) {
      message += `📝 *Detalhes Adicionais:*\n${data.additionalDetails}\n`;
    }
    
    message += `\n✅ *Solicito orçamento para este projeto!*`;
    
    return `https://wa.me/${companyWhatsApp}?text=${encodeURIComponent(message)}`;
  };

  const onSubmit = (data: QuoteFormData) => {
    try {
      const whatsappUrl = generateWhatsAppMessage(data);
      window.open(whatsappUrl, '_blank');
      setIsSuccess(true);
      form.reset();
      setTimeout(() => setIsSuccess(false), 5000);
    } catch (error) {
      console.error('Erro ao gerar mensagem WhatsApp:', error);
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
            Preencha o formulário e envie diretamente via WhatsApp para receber seu orçamento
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
              <h3 className="text-2xl font-bold text-slate-50 mb-2">WhatsApp Aberto!</h3>
              <p className="text-slate-300">Sua mensagem foi gerada. Complete o envio no WhatsApp.</p>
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

                  {/* Localização do Projeto */}
                  <FormField
                    control={form.control}
                    name="projectLocation"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-300">Localização do Projeto *</FormLabel>
                        <FormControl>
                          <Input 
                            {...field}
                            placeholder="Ex: São Paulo, SP"
                            className="bg-slate-700/50 border-slate-600 text-slate-50 placeholder-slate-400 focus:ring-primary-500 focus:border-primary-500"
                            data-testid="input-project-location"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  {/* Urgência */}
                  <FormField
                    control={form.control}
                    name="urgency"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-slate-300">Urgência</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger 
                              className="bg-slate-700/50 border-slate-600 text-slate-50 focus:ring-primary-500 focus:border-primary-500"
                              data-testid="select-urgency"
                            >
                              <SelectValue placeholder="Selecione a urgência" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="low">Sem pressa</SelectItem>
                            <SelectItem value="medium">Normal (15-30 dias)</SelectItem>
                            <SelectItem value="high">URGENTE (até 15 dias)</SelectItem>
                            <SelectItem value="emergency">EMERGENCIAL (até 7 dias)</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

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
                    className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white px-8 py-4 text-lg font-semibold shadow-2xl transform hover:scale-105 transition-all duration-300"
                    data-testid="button-submit-quote"
                  >
                    <MessageCircle className="mr-2 h-5 w-5" />
                    Enviar via WhatsApp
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
