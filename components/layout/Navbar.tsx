import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-6 py-3 bg-background/50 backdrop-blur-md border border-white/10 rounded-full w-[95%] md:w-auto md:min-w-[500px] shadow-lg">
      <div className="flex items-center gap-2">
        <Link href="/" className="text-xl font-bold tracking-tighter text-foreground">
          CLI IT
        </Link>
      </div>
      <div className="hidden md:flex items-center gap-6">
        <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          Home
        </Link>
        <Link href="#services" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          Servicios
        </Link>
        <Link href="#contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          Contacto
        </Link>
      </div>
      <div className="flex md:hidden">
        {/* Mobile menu trigger could go here */}
        <Button variant="ghost" size="icon">
          <span className="sr-only">Menu</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <line x1="4" x2="20" y1="12" y2="12" />
            <line x1="4" x2="20" y1="6" y2="6" />
            <line x1="4" x2="20" y1="18" y2="18" />
          </svg>
        </Button>
      </div>
    </nav>
  );
}
