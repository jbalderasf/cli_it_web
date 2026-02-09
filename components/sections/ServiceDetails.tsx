"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { AIAnimatedBeam } from "../visuals/AIAnimatedBeam";

export function ServiceDetails() {
  const sections = [
    {
      id: "ai",
      title:
        "Revoluciona tu Operación con Inteligencia Artificial de Vanguardia",
      content: (
        <>
          <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
            La automatización con IA no es solo una tendencia, sino una ventaja
            competitiva que reduce costos operativos y elimina errores humanos.
            En CL-IT no solo implementamos herramientas, sino que diseñamos
            soluciones estratégicas.
          </p>
          <ul className="space-y-4 mb-8">
            {[
              "Implementación de RAGs (Retrieval-Augmented Generation)",
              "Agentes autónomos para optimización de flujos",
              "Personalización técnica con seguridad y escalabilidad garantizada",
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </>
      ),
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
      imageAlt: "Representación visual de redes neuronales y flujos de datos",
      layout: "left", // Text Left | Image Right
    },
    {
      id: "custom-dev",
      title: "Software Escalable: Del Concepto al SaaS",
      content: (
        <>
          <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
            Construimos software desde cero (Desarrollo a la Medida), adaptado a
            tus flujos de trabajo específicos y potenciado con capacidades de IA
            nativas. Somos expertos en crear plataformas que permiten monetizar
            ideas o centralizar operaciones.
          </p>
          <ul className="space-y-4 mb-8">
            {[
              "Arquitecturas robustas basadas en DDD (Domain-Driven Design)",
              "Desarrollo de plataformas SaaS escalables en la nube",
              "Integración nativa de inteligencia artificial en el core del software",
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-foreground font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </>
      ),
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1000",
      imageAlt: "Interfaz limpia de dashboard y código moderno",
      layout: "right", // Image Left | Text Right
    },
    {
      id: "teams",
      title: "Talento Senior para Desafíos Complejos",
      content: (
        <>
          <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
            Nuestro servicio de Consultoría y Staff Augmentation ofrece
            flexibilidad total: desde la integración de expertos individuales
            hasta la formación de células de desarrollo completas.
          </p>
          <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
            Nuestros profesionales no solo escriben código, sino que aportan
            visión arquitectónica y metodologías ágiles para acelerar
            significativamente tu &quot;time-to-market&quot;.
          </p>
        </>
      ),
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000",
      imageAlt: "Equipo profesional colaborando en entorno tecnológico",
      layout: "left", // Text Left | Image Right
    },
  ];

  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto space-y-32">
        {sections.map((section) => (
          <motion.div
            key={section.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className={`flex flex-col ${
              section.layout === "right" ? "lg:flex-row-reverse" : "lg:flex-row"
            } items-center gap-12 lg:gap-24`}
          >
            {/* Text Content */}
            <div className="flex-1 space-y-8">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
                {section.title}
              </h2>
              <div className="prose prose-lg dark:prose-invert">
                {section.content}
              </div>
              <Button
                size="lg"
                className="h-12 px-8 text-base shadow-lg hover:shadow-xl transition-all"
              >
                Solicitar Consultoría Gratuita
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            {/* Image Visual */}
            <div className="flex-1 w-full relative group">
              {section.id === "ai" ? (
                <AIAnimatedBeam />
              ) : (
                <>
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-purple-500/20 rounded-2xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-2xl aspect-[4/3]">
                    <Image
                      src={section.image}
                      alt={section.imageAlt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
