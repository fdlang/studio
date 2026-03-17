import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Briefcase, 
  Users, 
  TrendingUp, 
  MessageSquare,
  ArrowUpRight,
  Clock
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function AdminDashboard() {
  const stats = [
    { label: "Proyectos Activos", value: "12", icon: Briefcase, change: "+2 este mes", color: "text-primary" },
    { label: "Clientes Totales", value: "48", icon: Users, change: "+5 este mes", color: "text-blue-500" },
    { label: "Leads Pendientes", value: "15", icon: MessageSquare, change: "8 urgentes", color: "text-orange-500" },
    { label: "Facturación Mensual", value: "€45.2k", icon: TrendingUp, change: "+12.5%", color: "text-accent" },
  ];

  const recentProjects = [
    { name: "Reforma Loft Chamberí", client: "Ana García", progress: 75, status: "En Proceso" },
    { name: "Cocina Calle Mayor", client: "Pedro Sánchez", progress: 40, status: "En Proceso" },
    { name: "Baño Suite Retiro", client: "Lucía M.", progress: 100, status: "Finalizado" },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Panel de Control</h1>
          <p className="text-muted-foreground">Bienvenido de nuevo, Administrador.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white px-4 py-2 rounded-lg border flex items-center gap-2 text-sm">
            <Clock size={16} />
            <span>Última actualización: hace 5 min</span>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <Card key={idx} className="border-none shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              <stat.icon className={stat.color} size={20} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <ArrowUpRight size={12} className="text-accent" />
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Estado de Proyectos Recientes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {recentProjects.map((project, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between text-sm font-medium">
                  <span>{project.name}</span>
                  <span className="text-muted-foreground">{project.progress}%</span>
                </div>
                <Progress value={project.progress} className="h-2" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Cliente: {project.client}</span>
                  <span className={project.status === "Finalizado" ? "text-accent font-bold" : ""}>
                    {project.status}
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Notificaciones Rápidas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { title: "Nuevo Lead: Reforma Baño", time: "Hace 10 min", type: "lead" },
                { title: "Documento subido por cliente", time: "Hace 1 hora", type: "document" },
                { title: "Presupuesto aceptado: Loft Chamberí", time: "Hace 3 horas", type: "budget" }
              ].map((notif, idx) => (
                <div key={idx} className="flex gap-4 p-3 rounded-lg hover:bg-secondary transition-colors cursor-pointer border-b last:border-0 border-border/50">
                  <div className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${
                    notif.type === 'lead' ? 'bg-orange-100 text-orange-600' : 
                    notif.type === 'document' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                  }`}>
                    {notif.type === 'lead' ? <MessageSquare size={18} /> : 
                     notif.type === 'document' ? <FileText size={18} /> : <CheckCircle size={18} />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{notif.title}</p>
                    <p className="text-xs text-muted-foreground">{notif.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}