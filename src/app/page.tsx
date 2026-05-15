import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Experience } from '@/components/Experience'
import { Skills } from '@/components/Skills'
import { Contact } from '@/components/Contact'
import { ScrollToTop } from '@/components/ui/ScrollToTop'
import { ScrollProgress } from '@/components/ui/ScrollProgress'

export default function Page() {
  return (
    <>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer className="py-10 text-center font-mono tracking-widest border-t border-cyber-cyan/10">
        <p className="text-cyber-muted/60 text-xs">
          TARIQ AL NABHANI <span className="text-cyber-cyan/40 mx-1">//</span> {new Date().getFullYear()}
        </p>
        <p className="text-cyber-muted/25 text-[10px] mt-1">tariqalnabhani.com</p>
      </footer>
      <ScrollToTop />
    </>
  )
}
