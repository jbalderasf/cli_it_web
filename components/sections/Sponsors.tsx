import { LogoCloud } from "@/components/logo-cloud";

export default function Sponsors() {
  return (
    <section className="w-full py-20">
      <div className="relative mx-auto max-w-3xl">
        <h2 className="mb-5 text-center text-xl font-medium tracking-tight text-foreground md:text-3xl">
          <span className="text-muted-foreground">
            Alianzas estratégicas con visión técnica.
          </span>
          <br />
          <span className="font-semibold">
            Soluciones que impulsan a los líderes del sector.
          </span>
        </h2>
        <div className="mask-[linear-gradient(to_right,transparent,black,transparent)] mx-auto my-5 h-px max-w-sm bg-border" />
        <LogoCloud />
        <div className="mask-[linear-gradient(to_right,transparent,black,transparent)] mt-5 h-px bg-border" />
      </div>
    </section>
  );
}
