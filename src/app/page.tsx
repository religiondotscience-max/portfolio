import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Projects } from "@/components/landing/projects";
import { Skills } from "@/components/landing/skills";
import { Contact } from "@/components/landing/contact";
import { Footer } from "@/components/landing/footer";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 w-full">
        <Hero />
        <Projects />
        <Separator />
        <Skills />
        <Separator />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
