import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Experience } from '@/components/Experience'
import { Skills } from '@/components/Skills'
import { Contact } from '@/components/Contact'
import { ScrollToTop } from '@/components/ui/ScrollToTop'

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="py-8 text-center font-mono text-cyber-muted text-xs tracking-widest border-t border-cyber-cyan/10">
        <p>TARIQ AL NABHANI // {new Date().getFullYear()}</p>
      </footer>
      <ScrollToTop />
    </>
  )
}
