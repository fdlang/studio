import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { CheckCircle, Hammer, Paintbrush, Ruler, ShieldCheck } from "lucide-react";
import { submitLeadAction } from "./actions/leads";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === "hero-bg");
  const kitchenImg = PlaceHolderImages.find(img => img.id === "service-kitchen");
  const bathroomImg = PlaceHolderImages.find(img => img.id === "service-bathroom");
  const apartmentImg = PlaceHolderImages.find(img => img.id === "project-apartment");

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[80vh] flex items-center justify-center overflow-hidden hero-gradient">
          <div className="absolute inset-0 z-0">
            <Image
              src={heroImg?.imageUrl || ""}
              alt={heroImg?.description || "Renovation"}
              fill
              className="object-cover opacity-20"
              priority
              data-ai-hint={heroImg?.imageHint}
            />
          </div>
          <div className="container relative z-10 px-4 text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-primary">
              Transformamos tu espacio, <br />
              <span className="text-accent">mejoramos tu vida.</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Expertos en reformas integrales y construcción con gestión digital 
              para que sigas el avance de tu obra en tiempo real.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg h-12 px-8" asChild>
                <Link href="#contact">Solicitar Presupuesto</Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg h-12 px-8" asChild>
                <Link href="#projects">Ver Proyectos</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestros Servicios</h2>
              <p className="text-muted-foreground">Soluciones completas para cada rincón de tu hogar.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Paintbrush className="text-primary h-6 w-6" />
                  </div>
                  <CardTitle>Reformas Integrales</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Renovación completa de viviendas, oficinas y locales comerciales con los más altos estándares.</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                    <Ruler className="text-accent h-6 w-6" />
                  </div>
                  <CardTitle>Diseño e Interiorismo</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Planificamos cada detalle para maximizar el espacio y la estética de tu hogar.</p>
                </CardContent>
              </Card>
              <Card className="border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <ShieldCheck className="text-primary h-6 w-6" />
                  </div>
                  <CardTitle>Gestión de Proyectos</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Nos encargamos de todo: licencias, materiales y supervisión diaria para tu tranquilidad.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Portfolio Highlights */}
        <section id="projects" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-12 text-center">Proyectos Recientes</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Cocina Vanguardista", img: kitchenImg },
                { title: "Baño Minimalista", img: bathroomImg },
                { title: "Reforma Loft", img: apartmentImg }
              ].map((project, idx) => (
                <div key={idx} className="group relative overflow-hidden rounded-xl shadow-md">
                  <Image
                    src={project.img?.imageUrl || ""}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="object-cover h-64 w-full group-hover:scale-105 transition-transform duration-300"
                    data-ai-hint={project.img?.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                    <h3 className="text-white font-bold text-xl">{project.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contact" className="py-20 bg-white">
          <div className="container mx-auto px-4 max-w-4xl">
            <Card className="p-8 shadow-2xl border-primary/10 overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-bl-full -z-10" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h2 className="text-3xl font-bold mb-6">¿Hablamos de tu proyecto?</h2>
                  <p className="text-muted-foreground mb-8">
                    Déjanos tus datos y un breve resumen de lo que necesitas. Un técnico te contactará en menos de 24 horas.
                  </p>
                  <ul className="space-y-4">
                    <li className="flex items-center gap-3">
                      <CheckCircle className="text-accent h-5 w-5" />
                      <span>Presupuesto sin compromiso</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="text-accent h-5 w-5" />
                      <span>Visita técnica gratuita</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="text-accent h-5 w-5" />
                      <span>Plazos de entrega garantizados</span>
                    </li>
                  </ul>
                </div>
                <form action={submitLeadAction} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre completo</Label>
                    <Input id="name" name="name" placeholder="Tu nombre" required />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" placeholder="tu@email.com" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Teléfono</Label>
                      <Input id="phone" name="phone" placeholder="600 000 000" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">¿Qué tienes en mente?</Label>
                    <Textarea id="message" name="message" placeholder="Describe brevemente tu reforma..." className="min-h-[120px]" required />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-lg py-6 shadow-lg shadow-primary/20 transition-all">
                    Enviar Solicitud
                  </Button>
                </form>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <footer className="bg-primary text-white py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <Hammer className="h-6 w-6" />
              <span className="text-2xl font-bold font-headline">ReformTrack</span>
            </div>
            <div className="text-sm text-primary-foreground/60">
              © {new Date().getFullYear()} ReformTrack S.L. Todos los derechos reservados.
            </div>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-accent transition-colors">Aviso Legal</Link>
              <Link href="#" className="hover:text-accent transition-colors">Privacidad</Link>
              <Link href="/login" className="hover:text-accent transition-colors">Panel Admin</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
