"use client";

import Link from "next/link";
import { Hammer, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Hammer className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold font-headline text-primary">ReformTrack</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="#services" className="text-sm font-medium hover:text-primary transition-colors">Servicios</Link>
            <Link href="#projects" className="text-sm font-medium hover:text-primary transition-colors">Proyectos</Link>
            <Link href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Presupuesto</Link>
            <Button asChild variant="outline" size="sm">
              <Link href="/login">Acceso Clientes</Link>
            </Button>
          </div>

          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t bg-background p-4 space-y-4">
          <Link href="#services" className="block text-base font-medium" onClick={() => setIsOpen(false)}>Servicios</Link>
          <Link href="#projects" className="block text-base font-medium" onClick={() => setIsOpen(false)}>Proyectos</Link>
          <Link href="#contact" className="block text-base font-medium" onClick={() => setIsOpen(false)}>Presupuesto</Link>
          <Button asChild className="w-full">
            <Link href="/login">Acceso Clientes</Link>
          </Button>
        </div>
      )}
    </nav>
  );
}