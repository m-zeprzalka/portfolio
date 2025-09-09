import { About } from "@/components/About"
import { Header } from "@/components/Header"
import { Hero } from "@/components/Hero"
import { Skills } from "@/components/Skills"
import { Articles } from "@/components/Articles"
import { Cta } from "@/components/Cta"
import { Footer } from "@/components/Footer"

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <About />
      <Skills />
      <Articles />
      <Cta />
      <Footer />
    </>
  )
}
