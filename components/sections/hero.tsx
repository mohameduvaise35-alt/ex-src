import { AnimatedSection } from "@/components/animated-section";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Rocket, Users } from "lucide-react";
import Image from "next/image";
import Link from 'next/link';
import { PlaceHolderImages } from "@/lib/placeholder-images";

const highlights = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: "Student-Led",
    description: "An initiative by the students, for the students, fostering peer-to-peer learning and leadership.",
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
    title: "Project-Based Learning",
    description: "Hands-on experience turning theoretical knowledge into practical, real-world applications.",
  },
  {
    icon: <Rocket className="h-8 w-8 text-primary" />,
    title: "Real-World Impact",
    description: "Focus on creating solutions that address tangible problems and have potential for market viability.",
  },
];

const heroImage = PlaceHolderImages.find(p => p.id === 'hero-image');

export default function HeroSection() {
  return (
    <section id="home" className="relative w-full pt-20 pb-12 md:pt-32 md:pb-20 lg:pt-40 lg:pb-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
            <AnimatedSection className="flex flex-col justify-center space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tighter text-primary sm:text-5xl md:text-6xl lg:text-7xl">
                  CampusCatalyst
                </h1>
                <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl">
                  Fostering Innovation, Building Futures. A student-led initiative to transform ideas into impactful ventures through mentorship, collaboration, and hands-on learning.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
                  <Link href="#process">Discover Our Process</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                   <Link href="#about">Learn More</Link>
                </Button>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              {heroImage && 
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                width={1200}
                height={600}
                data-ai-hint={heroImage.imageHint}
                className="mx-auto aspect-[4/3] overflow-hidden rounded-xl object-cover lg:aspect-video"
                priority
              />}
            </AnimatedSection>
          </div>

          <AnimatedSection className="mt-16 md:mt-24">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {highlights.map((highlight) => (
                <Card key={highlight.title} className="bg-white/50 backdrop-blur-sm transition-transform hover:scale-105 hover:shadow-lg">
                  <CardHeader className="flex flex-row items-center gap-4 pb-2">
                    {highlight.icon}
                    <CardTitle className="text-xl">{highlight.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{highlight.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </AnimatedSection>
        </div>
    </section>
  );
}
