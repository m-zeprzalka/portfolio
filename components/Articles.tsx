import Link from "next/link"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const articlesData = [
  {
    id: 1,
    title:
      "Projekt aplikacji do przewidywania kursów kryptowalut - cryptonique",
    badge: "Krypto",
    badgeLink: "/crypto",
    content:
      'Kilka lat temu wpadłem na pomysł. A może by tak stworzyć aplikację do "przewidywania kursów" kryptowalut? Wykonałem wstępny projekt w figmie i ...',
  },
  {
    id: 2,
    title: "Drugi artykuł przykładowy",
    badge: "React",
    badgeLink: "/react",
    content: "Opis drugiego artykułu...",
  },
  {
    id: 3,
    title: "Trzeci artykuł przykładowy",
    badge: "Next.js",
    badgeLink: "/nextjs",
    content: "Opis trzeciego artykułu...",
  },
]

export function Articles() {
  return (
    <section className="p-4 container mx-auto grid gap-4 md:grid-cols-2">
      {articlesData.map((article) => (
        <Card key={article.id}>
          <div className="aspect-video bg-muted rounded-t-lg -mt-6 overflow-hidden">
            <img
              src={`https://picsum.photos/800/450?random=${article.id}`}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
          <CardHeader>
            <CardTitle>{article.title}</CardTitle>
            <CardDescription className="mt-2">
              <Badge>
                <Link href={article.badgeLink}>{article.badge}</Link>
              </Badge>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p>{article.content}</p>
          </CardContent>
        </Card>
      ))}
    </section>
  )
}
