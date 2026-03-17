import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Hammer, Calendar, FileText, CheckCircle2, Clock } from "lucide-react";
import Image from "next/image";

export default function ClientDashboard() {
  const project = {
    title: "Reforma Integral Loft Chamberí",
    status: "In Progress",
    progress: 68,
    startDate: "15 Oct 2023",
    estEndDate: "20 Dec 2023",
    updates: [
      { id: 1, title: "Fontanería terminada", date: "Hoy, 10:30", desc: "Se ha completado la instalación de tuberías en baño y cocina.", img: "https://picsum.photos/seed/fontaneria/400/300" },
      { id: 2, title: "Derribo de tabiques", date: "Ayer", desc: "Zonas comunes despejadas según plano.", img: "https://picsum.photos/seed/derribo/400/300" },
    ],
    documents: [
      { name: "Presupuesto_Final.pdf", type: "PDF", size: "2.4MB" },
      { name: "Plano_Planta_Aprobado.pdf", type: "PDF", size: "5.1MB" },
      { name: "Contrato_Servicios.pdf", type: "PDF", size: "1.2MB" },
    ]
  };

  return (
    <div className="min-h-screen bg-background pb-12">
      <header className="bg-primary text-white py-12 mb-8 shadow-xl shadow-primary/10">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2 opacity-80">
              <Hammer size={18} />
              <span className="text-sm font-medium tracking-wide uppercase">Tu Proyecto</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">{project.title}</h1>
          </div>
          <div className="flex gap-4">
            <Badge className="bg-accent text-accent-foreground px-4 py-1 text-sm">Activo</Badge>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Progress & Info */}
        <div className="lg:col-span-2 space-y-8">
          <Card className="border-none shadow-lg overflow-hidden">
            <CardHeader className="bg-white border-b">
              <div className="flex justify-between items-center mb-4">
                <CardTitle>Progreso de la Obra</CardTitle>
                <span className="text-2xl font-bold text-primary">{project.progress}%</span>
              </div>
              <Progress value={project.progress} className="h-3" />
            </CardHeader>
            <CardContent className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Fecha Inicio</p>
                  <p className="font-semibold">{project.startDate}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50">
                <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-bold tracking-tighter">Fin Estimado</p>
                  <p className="font-semibold">{project.estEndDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <CheckCircle2 className="text-accent" />
              Últimos Avances
            </h2>
            <div className="grid gap-6">
              {project.updates.map((update) => (
                <Card key={update.id} className="border-none shadow-md overflow-hidden flex flex-col md:flex-row hover:shadow-lg transition-shadow">
                  <div className="md:w-1/3 relative h-48 md:h-auto">
                    <Image 
                      src={update.img} 
                      alt={update.title} 
                      fill 
                      className="object-cover" 
                    />
                  </div>
                  <div className="p-6 flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-xl font-bold">{update.title}</h3>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">{update.date}</span>
                    </div>
                    <p className="text-muted-foreground mb-4 leading-relaxed">{update.desc}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-8">
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText size={20} className="text-primary" />
                Documentación
              </CardTitle>
              <CardDescription>Planos, contratos y facturas.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {project.documents.map((doc, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted transition-colors cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded bg-red-100 flex items-center justify-center text-red-600 text-[10px] font-bold">PDF</div>
                    <div>
                      <p className="text-sm font-medium leading-none mb-1">{doc.name}</p>
                      <p className="text-[10px] text-muted-foreground uppercase">{doc.size}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-accent/5 border-dashed border-2 border-accent/20">
            <CardContent className="p-6 text-center">
              <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4 text-accent">
                <Hammer size={24} />
              </div>
              <h3 className="font-bold mb-2">¿Necesitas contactarnos?</h3>
              <p className="text-sm text-muted-foreground mb-4">Tu gestor de obra responderá a tus dudas directamente.</p>
              <button className="w-full bg-primary text-white py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors">
                Enviar Mensaje
              </button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}