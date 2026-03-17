import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { BrainCircuit, ExternalLink, Mail, Phone, Sparkles } from "lucide-react";

export default function LeadsPage() {
  const leads = [
    { 
      id: 1, 
      name: "Sofía Martínez", 
      email: "sofia@gmail.com", 
      phone: "611 222 333", 
      message: "Quiero reformar mi baño completo. Busco algo moderno y con platos de ducha a ras de suelo.", 
      status: "new",
      aiSummary: "Fuerte interés en renovación de baño con especificaciones de diseño. Alta prioridad.",
      aiStatus: "qualified"
    },
    { 
      id: 2, 
      name: "Javier Ruiz", 
      email: "jruiz@empresa.es", 
      phone: "655 444 333", 
      message: "Consulta sobre precios por metro cuadrado de pintura.", 
      status: "contacted",
      aiSummary: "Inquiry general sobre precios. Intentar cualificar el tamaño del proyecto.",
      aiStatus: "new"
    },
    { 
      id: 3, 
      name: "Elena Blanco", 
      email: "elena.blanco@outlook.com", 
      phone: "622 888 777", 
      message: "Necesito presupuesto para reforma integral de piso de 90m2 en Madrid Centro.", 
      status: "new",
      aiSummary: "Proyecto de gran escala (reforma integral). Cliente potenciales clave.",
      aiStatus: "qualified"
    }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Gestión de Leads</h1>
          <p className="text-muted-foreground">Administra y cualifica las nuevas solicitudes de clientes.</p>
        </div>
        <div className="flex items-center gap-2 bg-primary/5 px-4 py-2 rounded-full border border-primary/20">
          <BrainCircuit className="text-primary h-4 w-4" />
          <span className="text-xs font-semibold text-primary uppercase tracking-wider">AI Analysis Enabled</span>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6">
        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="bg-white border-b">
            <CardTitle className="text-lg flex items-center gap-2">
              <Sparkles className="text-accent h-5 w-5" />
              Solicitudes Recientes
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="w-[200px]">Contacto</TableHead>
                  <TableHead>Mensaje</TableHead>
                  <TableHead className="w-[300px]">AI Insight</TableHead>
                  <TableHead className="text-center">Estado AI</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leads.map((lead) => (
                  <TableRow key={lead.id} className="hover:bg-muted/10 transition-colors">
                    <TableCell className="font-medium">
                      <div className="flex flex-col">
                        <span>{lead.name}</span>
                        <div className="flex items-center gap-2 mt-1">
                          <Mail size={12} className="text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">{lead.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone size={12} className="text-muted-foreground" />
                          <span className="text-xs text-muted-foreground">{lead.phone}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[300px]">
                      <p className="text-xs text-muted-foreground line-clamp-2 italic">"{lead.message}"</p>
                    </TableCell>
                    <TableCell>
                      <div className="bg-accent/5 border border-accent/10 p-2 rounded-lg text-xs leading-relaxed text-accent-foreground">
                        {lead.aiSummary}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant={lead.aiStatus === 'qualified' ? 'default' : 'secondary'} className="capitalize">
                        {lead.aiStatus}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button size="sm" variant="outline" title="Ver Detalles">
                          <ExternalLink size={14} />
                        </Button>
                        <Button size="sm" className="bg-primary">Contactar</Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}