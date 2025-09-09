import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-background/65 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Logo & About */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span>/</span>
              <Link href="/" className="text-xl">
                zeprzalka.com
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">
              Full-stack developer, projektant i strateg. Tworzę rozwiązania,
              które łączą biznes z technologią.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Nawigacja</h3>
            <nav className="flex flex-col space-y-2">
              <Link
                href="/about"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                O mnie
              </Link>
              <Link
                href="/blog"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Blog
              </Link>
              <Link
                href="/projects"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Projekty
              </Link>
              <Link
                href="/contact"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Kontakt
              </Link>
            </nav>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">Social</h3>
            <nav className="flex flex-col space-y-2">
              <Link
                href="https://github.com"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                GitHub
              </Link>
              <Link
                href="https://linkedin.com"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                LinkedIn
              </Link>
              <Link
                href="https://twitter.com"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Twitter
              </Link>
              <Link
                href="mailto:kontakt@zeprzalka.com"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                Email
              </Link>
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t">
          <p className="text-center text-sm text-muted-foreground">
            ♥ {new Date().getFullYear()} zeprzalka.com. Żadne prawa nie są
            zastrzeżone
          </p>
        </div>
      </div>
    </footer>
  )
}
