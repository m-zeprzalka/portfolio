import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function Cta() {
  return (
    <section className="p-4 container mx-auto">
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-6">
          <div>
            <h2 className="text-3xl font-bold">
              Zrealizujmy
              <br />
              Twój projekt
            </h2>
            <p className="mt-4 text-muted-foreground">
              Masz ambitny pomysł, ale nie wiesz, od czego zacząć? A może
              potrzebujesz partnera, który pomoże Twojemu produktowi wejść na
              wyższy poziom?
            </p>
          </div>

          <div>
            <p className="font-semibold mb-4">
              Porozmawiajmy – bez zobowiązań.
            </p>
            <div className="space-y-2">
              <Badge variant="secondary" className="mr-2">
                ✓ Odpowiedź w ciągu 24 godzin
              </Badge>
              <Badge variant="secondary" className="mr-2">
                ✓ Bezpłatna konsultacja wstępna
              </Badge>
              <Badge variant="secondary">✓ Konkretny plan działania</Badge>
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Opowiedz o swoim projekcie</CardTitle>
            <CardDescription>
              Wypełnij formularz, a skontaktuję się z Tobą z propozycją
              pierwszych kroków.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="text-sm font-medium mb-2 block"
                >
                  Twoje imię
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Jak mam się do Ciebie zwracać?"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="text-sm font-medium mb-2 block"
                >
                  Email kontaktowy
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="twoj@email.com"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="project-type"
                  className="text-sm font-medium mb-2 block"
                >
                  Rodzaj projektu
                </label>
                <Input
                  id="project-type"
                  type="text"
                  placeholder="np. Strona firmowa, E-commerce, Aplikacja mobilna..."
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="text-sm font-medium mb-2 block"
                >
                  Opowiedz o swoim projekcie
                </label>
                <textarea
                  id="message"
                  className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  placeholder="Opisz swoje cele, wyzwania lub pytania. Im więcej szczegółów, tym lepiej będę mógł Ci pomóc..."
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                Wyślij wiadomość
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
