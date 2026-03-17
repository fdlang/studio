"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { 
  Hammer, 
  LayoutDashboard, 
  Users, 
  Briefcase, 
  MessageSquare, 
  Bell, 
  Settings, 
  LogOut,
  FileText
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard" },
  { icon: MessageSquare, label: "Leads / Inquiries", href: "/admin/leads" },
  { icon: Users, label: "Clientes", href: "/admin/clients" },
  { icon: Briefcase, label: "Proyectos", href: "/admin/projects" },
  { icon: FileText, label: "Documentos", href: "/admin/documents" },
  { icon: Bell, label: "Notificaciones", href: "/admin/notifications" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-white border-r h-screen flex flex-col sticky top-0 shadow-sm">
      <div className="p-6">
        <Link href="/admin/dashboard" className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-lg text-white">
            <Hammer size={20} />
          </div>
          <span className="font-bold text-xl text-primary font-headline">ReformTrack</span>
        </Link>
      </div>

      <nav className="flex-grow px-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? "bg-primary text-white shadow-md shadow-primary/20" 
                  : "text-muted-foreground hover:bg-secondary hover:text-primary"
              )}
            >
              <item.icon size={20} className={cn(isActive ? "text-white" : "group-hover:text-primary")} />
              <span className="font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t space-y-2">
        <Link
          href="/admin/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-secondary hover:text-primary transition-all"
        >
          <Settings size={20} />
          <span className="font-medium">Configuración</span>
        </Link>
        <Link
          href="/"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-destructive hover:bg-destructive/10 transition-all"
        >
          <LogOut size={20} />
          <span className="font-medium">Cerrar Sesión</span>
        </Link>
      </div>
    </aside>
  );
}