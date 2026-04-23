import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { CheckCircle2, Circle, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

type StatusType = "done" | "doing" | "planned";

const statuses: { state: StatusType; text: string; date?: string; label?: string }[] = [
  { state: "done", text: "Estudo de mercado e tese validados", date: "Abril 2026" },
  { state: "doing", text: "Wireframes dos fluxos paciente e terapeuta", label: "navegável até fim de Maio" },
  { state: "doing", text: "Entrevistas com psicólogos em PT", label: "objetivo 30 entrevistas até fim do trimestre" },
  { state: "doing", text: "Design partners (10 slots)", label: "aberto" },
  { state: "planned", text: "Protótipo funcional", date: "Setembro 2026" },
  { state: "planned", text: "Piloto clínico com 20 pacientes", date: "Janeiro 2027" },
];

function StatusIcon({ state }: { state: StatusType }) {
  if (state === "done") return <CheckCircle2 className="w-5 h-5 text-success mt-0.5 shrink-0" />;
  if (state === "doing") return <RefreshCw className="w-5 h-5 text-teal mt-0.5 shrink-0" />;
  return <Circle className="w-5 h-5 text-gray-warm mt-0.5 shrink-0 opacity-40" />;
}

export default function ConstructionStatus() {
  return (
    <section className="bg-white border-t border-b border-stone-200">
      <ScrollReveal className="px-6 md:px-8 py-20 md:py-24 max-w-5xl mx-auto flex flex-col items-start gap-12 w-full">
        <div className="flex flex-col gap-6">
          <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium bg-accent text-teal w-max">
            Onde estamos hoje
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-navy max-w-3xl leading-[1.3]">
            Transparência radical sobre o estado da construção.
          </h2>
        </div>

        <div className="flex flex-col gap-6 w-full max-w-3xl">
          {statuses.map((item, idx) => (
            <div key={idx} className={cn(
              "flex items-start gap-4 p-4 rounded-lg transition-colors border",
              item.state === 'doing' ? 'border-accent bg-accent/30' : 'border-stone-200 bg-white'
            )}>
              <StatusIcon state={item.state} />
              <div className="flex flex-col">
                <span className={cn(
                  "font-medium text-base",
                  item.state === 'planned' ? 'text-gray-warm' : 'text-ink'
                )}>
                  {item.text}
                </span>
                {(item.date || item.label) && (
                  <span className="text-sm text-gray-warm mt-1">
                    {item.date ? item.date : item.label}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
    </section>
  );
}
