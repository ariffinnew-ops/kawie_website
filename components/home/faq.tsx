import Reveal from "./reveal"
import { SectionHeading } from "@/components/brand/section-heading"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const FAQS = [
  {
    q: "How is UEOS priced?",
    a: "By module, customisable to your operations.",
  },
  {
    q: "Do we need to replace our current system?",
    a: "No. UEOS can work alongside it; integration depends on scope.",
  },
  {
    q: "Can we start with one module?",
    a: "Yes.",
  },
  {
    q: "How long does setup take?",
    a: "Standard modules can go live in as little as 2 weeks. Customisation or integration depends on scope.",
  },
  {
    q: "How do you handle our data?",
    a: "Built with PDPA compliance in mind; working towards ISO/IEC 27001 & 27701.",
  },
]

export default function Faq() {
  return (
    <section id="faq" className="px-4 pb-16 sm:px-6 sm:pb-20">
      <div className="mx-auto max-w-[820px]">
        <Reveal>
          <SectionHeading eyebrow="FAQ" title="Common questions." />
        </Reveal>
        <Reveal className="mt-8">
          <Accordion type="single" collapsible className="kd-card overflow-hidden px-5 sm:px-7">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`} className="border-white/12">
                <AccordionTrigger className="min-h-11 items-center py-4 font-heading text-[16px] font-bold text-white hover:no-underline sm:text-[17px]">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="font-body text-[15px] leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
