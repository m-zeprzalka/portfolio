import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export function Skills() {
  return (
    <Accordion
      type="single"
      collapsible
      className="gap-4 p-4 container mx-auto"
      defaultValue="item-1"
    >
      <AccordionItem value="item-1">
        <AccordionTrigger>Strategia i Produkt Cyfrowy</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Od analizy rynku i potrzeb użytkowników (UX), przez architekturę
            informacji, po tworzenie interaktywnych prototypów i strategię
            rozwoju. Projektuję produkty, które użytkownicy kochają, a biznes
            docenia.
          </p>
          <p>
            Narzędzia: Figma, Analiza Danych, Human-Centered Design, Product
            Roadmapping
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Development i Technologia</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Wdrażam responsywne, wydajne i skalowalne serwisy internetowe.
            Specjalizuję się w nowoczesnym frontendzie i integracji rozwiązań
            AI, które automatyzują procesy i dostarczają realną wartość.
          </p>
          <p>
            Narzędzia: Next.js, React, JavaScript, HTML/CSS, WordPress, Vercel,
            API (OpenAI, Gemini)
          </p>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Kreacja i Komunikacja Wizualna</AccordionTrigger>
        <AccordionContent className="flex flex-col gap-4 text-balance">
          <p>
            Tworzę spójną i angażującą komunikację – od brandingu i
            identyfikacji wizualnej, przez zaawansowaną grafikę cyfrową, po
            dynamiczne animacje. Dbam o to, by Twoja marka opowiadała historię i
            wyróżniała się na rynku.
          </p>
          <p>
            Narzędzia: Adobe Photoshop, After Effects, Premiere Pro, Blender,
            Figma
          </p>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
