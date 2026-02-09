"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, MessageCircle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Contact = () => {
  const contactInfo = {
    email: "contacto@cli-it.com.mx",
    whatsapp: "55 2105 4083",
    whatsappLink: "https://wa.me/525521054083",
    emailLink: "mailto:contacto@cli-it.com.mx",
  };

  return (
    <section className="py-24 relative overflow-hidden" id="contact">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary via-purple-500 to-blue-600"
          >
            ¿Listo para Transformar tu Negocio?
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
          >
            Hablemos sobre cómo nuestras soluciones de IA pueden optimizar tus
            procesos y escalar tu crecimiento.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Email Card */}
          <motion.a
            href={contactInfo.emailLink}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="group relative p-8 rounded-2xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
            <div className="relative flex flex-col items-center text-center gap-4">
              <div className="p-4 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  Envíanos un Correo
                </h3>
                <p className="text-muted-foreground group-hover:text-primary transition-colors">
                  {contactInfo.email}
                </p>
              </div>
              <Button
                variant="ghost"
                className="group-hover:translate-x-1 transition-transform"
              >
                Escribir ahora <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.a>

          {/* WhatsApp Card */}
          <motion.a
            href={contactInfo.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="group relative p-8 rounded-2xl bg-card border border-border/50 hover:border-green-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/5"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
            <div className="relative flex flex-col items-center text-center gap-4">
              <div className="p-4 rounded-full bg-green-500/10 text-green-600 group-hover:scale-110 transition-transform duration-300">
                <MessageCircle className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">WhatsApp</h3>
                <p className="text-muted-foreground group-hover:text-green-600 transition-colors">
                  {contactInfo.whatsapp}
                </p>
              </div>
              <Button
                variant="ghost"
                className="group-hover:translate-x-1 transition-transform"
              >
                Iniciar Chat <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
};
