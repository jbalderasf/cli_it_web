"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Brain, Shield, Database, Network } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";


export const AISolutions = () => {
  return (
    <section className="py-24 bg-secondary/30 relative overflow-hidden">
        {/* Background gradient/blur */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
            <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl opacity-50" />
            <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-3xl opacity-50" />
        </div>

      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div className="max-w-xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600"
            >
              AI Solutions
            </motion.h2>
          </div>
          <div className="max-w-md text-right md:text-left">
             <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-muted-foreground font-light"
            >
              Desde la automatización hasta el análisis avanzado, damos vida a tu visión con IA personalizada.
            </motion.p>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(350px,auto)]">
          
          {/* Card 1: Feature Principal */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-1 bg-card rounded-2xl p-8 border border-border/50 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group overflow-hidden relative"
          >
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110" />

            <div>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Modelos Personalizados & RAG</h3>
              <p className="text-muted-foreground mb-6">
                Implementamos arquitecturas avanzadas adaptadas a tu negocio.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-sm text-foreground/80">
                  <div className="w-6 h-6 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
                    <Database className="w-3.5 h-3.5 text-green-600" />
                  </div>
                  Entrenamiento de dominio específico
                </li>
                <li className="flex items-center gap-3 text-sm text-foreground/80">
                   <div className="w-6 h-6 rounded-full bg-blue-500/10 flex items-center justify-center shrink-0">
                    <Shield className="w-3.5 h-3.5 text-blue-600" />
                  </div>
                  Seguridad en integración de datos
                </li>
              </ul>
            </div>
            
            <Button className="w-full group" size="lg">
              Agendar Consulta Gratuita
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          {/* Card 2: Aspecto Técnico */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-1 bg-zinc-950 rounded-2xl p-6 border border-zinc-800 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden relative"
          >
             {/* Simple header for code window */}
             <div className="flex gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
             </div>

            <div className="flex-1 font-mono text-sm overflow-hidden mb-4 relative z-10">
               <h3 className="text-white/90 font-semibold mb-4 text-lg">Context-Aware Responses</h3>
              <div className="text-blue-400">def <span className="text-yellow-300">custom_rag_query</span>(user_input):</div>
              <div className="pl-4 text-zinc-400">
                context = <span className="text-purple-400">vector_db</span>.search(user_input)
              </div>
              <div className="pl-4 text-zinc-400">
                response = <span className="text-purple-400">llm</span>.generate(
              </div>
              <div className="pl-8 text-zinc-400">
                prompt=user_input,
              </div>
              <div className="pl-8 text-zinc-400">
                context=context
              </div>
              <div className="pl-4 text-zinc-400">
                )
              </div>
              <div className="pl-4 text-zinc-400">
                <span className="text-blue-400">return</span> response
              </div>
            </div>
            
            <div className="mt-auto">
                 <div className="text-xs text-zinc-500 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    System Active
                 </div>
            </div>
          </motion.div>

          {/* Card 3: Visualización de Datos */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="md:col-span-1 bg-card rounded-2xl border border-border/50 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden relative group"
          >
             <div className="p-6 pb-0 relative z-10">
                <h3 className="text-xl font-bold mb-1">Visualización de Datos</h3>
                <p className="text-sm text-muted-foreground">Conectando tus datos con inteligencia.</p>
             </div>
            
             <div className="flex-1 relative w-full h-[250px] mt-4">
                 <Image 
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800"
                    alt="Data Visualization Network"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                 
                 {/* Overlay nodes simulation */}
                 <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                    <div className="bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border/50 text-xs font-medium flex items-center gap-2">
                        <Database className="w-3 h-3 text-blue-500" /> Tus Datos
                    </div>
                    <div className="bg-background/80 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border/50 text-xs font-medium flex items-center gap-2">
                         <Network className="w-3 h-3 text-purple-500" /> RAG Engine
                    </div>
                 </div>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
