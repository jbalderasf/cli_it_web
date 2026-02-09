import Link from "next/link";
import { Facebook, Instagram, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-background/50 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-6 px-6 py-8 md:flex-row md:gap-0">
        <div className="text-sm text-muted-foreground">
          <p>
            CLI IT Consultoría © {new Date().getFullYear()}. Todos los derechos
            reservados.
          </p>
        </div>

        <nav className="flex gap-8 text-sm font-medium text-foreground/80">
          <Link
            href="#services"
            className="hover:text-primary transition-colors"
          >
            Servicios
          </Link>
          <Link href="#about" className="hover:text-primary transition-colors">
            Nosotros
          </Link>
          <Link
            href="#contact"
            className="hover:text-primary transition-colors"
          >
            Contacto
          </Link>
        </nav>

        <div className="flex items-center gap-6">
          <Link
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Facebook"
          >
            <Facebook className="h-5 w-5" />
          </Link>
          <Link
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5" />
          </Link>
          <Link
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
