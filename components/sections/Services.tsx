"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  BrainCircuit,
  CodeXml,
  Smartphone,
  Database,
  ArrowRight,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const services = [
  {
    title: "IA Generativa & Automatización",
    description:
      "Implementación de agentes inteligentes, sistemas RAG (Retrieval-Augmented Generation) y automatización de flujos de trabajo con modelos de lenguaje de última generación.",
    icon: BrainCircuit,
  },
  {
    title: "Software a la Medida",
    description:
      "Arquitecturas escalables en la nube, microservicios y plataformas web de alto rendimiento diseñadas para resolver problemas de negocio específicos.",
    icon: CodeXml,
  },
  {
    title: "Apps Móviles Multiplataforma",
    description:
      "Desarrollo nativo e híbrido (iOS y Android) con un enfoque obsesivo en la experiencia de usuario (UX) y el rendimiento técnico.",
    icon: Smartphone,
  },
  {
    title: "Data & Analytics",
    description:
      "Transformamos datos crudos en decisiones estratégicas. Pipelines de datos, dashboards en tiempo real e infraestructura de datos moderna.",
    icon: Database,
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section
      id="services"
      ref={ref}
      className="py-24 bg-slate-50 relative overflow-hidden rounded-3xl border border-border/50"
    >
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-30" />
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="container px-4 md:px-6 relative z-10 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium mb-4">
            Soluciones End-to-End
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900 max-w-2xl mx-auto">
            Impulsamos tu negocio con tecnología de vanguardia
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="h-full bg-white/50 backdrop-blur-sm border-slate-200/60 shadow-sm hover:shadow-lg transition-all duration-300 group flex flex-col">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center mb-4 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors duration-300">
                    <service.icon className="w-6 h-6 text-slate-600 group-hover:text-blue-600 transition-colors duration-300" />
                  </div>
                  <CardTitle className="text-xl font-bold text-slate-900">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription className="text-slate-600 leading-relaxed text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
                <div className="p-6 pt-0 mt-auto">
                  <Button
                    variant="ghost"
                    className="p-0 h-auto font-medium text-slate-900 hover:text-blue-600 hover:bg-transparent group/btn"
                  >
                    Saber más
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover/btn:translate-x-1" />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
