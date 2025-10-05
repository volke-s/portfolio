
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
  return (
    <section className="w-full py-24 md:py-32 lg:py-40">
      <div className="container px-4 text-center md:px-6">
        <div className="mx-auto max-w-3xl space-y-4">
          <h1 className="animate-fade-in font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Creative Developer & Designer
          </h1>
          <p className="fade-in fade-in-delay-1 mx-auto max-w-[700px] text-muted-foreground md:text-xl">
            I build beautiful, interactive, and user-friendly web experiences. Explore my work and get in touch.
          </p>
        </div>
        <div className="fade-in fade-in-delay-2 mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="#contact">Contact Me</Link>
          </Button>
          <Button asChild variant="secondary" size="lg">
            <Link href="#portfolio">View My Work</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
