import { Button } from "@/components/ui/button"
import { MousePointerClick } from "lucide-react"

export function Hero() {
  return (
    <section className="flex flex-col gap-4 p-4 container mx-auto">
      <h1 className="text-4xl sm:text-5xl md:text-6xl xl:text-8xl">
        Przekształcam ambitne wyzwania biznesowe w produkty cyfrowe.
      </h1>

      <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-thin mt-4">
        Digital Solutions Architect - ponad 12+ lat doświadczenia w tworzeniu
        innowacyjnych rozwiązań webowych i multimedialnych
      </h2>

      <div className="my-4">
        <Button>
          <MousePointerClick />
          Zarezerwuj Bezpłatną Kosultację
        </Button>
      </div>

      <video autoPlay muted loop playsInline className="rounded-lg">
        <source src="/hero_web.mp4" type="video/mp4" />
      </video>
    </section>
  )
}
