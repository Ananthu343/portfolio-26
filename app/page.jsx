import { Hero } from '@/components/Hero';
import { SkillsBento } from '@/components/SkillsBento';
import { Experience } from '@/components/Experience';
import { Projects } from '@/components/Projects';
import { DevOpsConsole } from '@/components/DevOpsConsole';
import { Contact } from '@/components/Contact';
import { StickyResume } from '@/components/StickyResume';

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Hero />
      <SkillsBento />
      <Experience />
      <Projects />
      <DevOpsConsole />
      <Contact />
      <StickyResume />
    </main>
  );
}
