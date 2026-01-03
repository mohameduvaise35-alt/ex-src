import { AnimatedSection } from "@/components/animated-section";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { AlertTriangle } from "lucide-react";

const problemImage = PlaceHolderImages.find(p => p.id === 'problem-image');

export default function ProblemStatementSection() {
  return (
    <section id="problem" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
          <AnimatedSection>
            {problemImage && 
              <Image
                src={problemImage.imageUrl}
                alt={problemImage.description}
                data-ai-hint={problemImage.imageHint}
                width={600}
                height={400}
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full"
              />
            }
          </AnimatedSection>
          <AnimatedSection delay={200} className="space-y-4">
            <div className="inline-block rounded-lg bg-accent/10 px-3 py-1 text-sm text-accent-foreground font-medium">The Need for Innovation</div>
            <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl">
              Bridging the Gap Between Theory and Practice
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              While our academic curriculum provides a strong theoretical foundation, many students graduate with limited practical experience in building, launching, and managing real-world projects. There is a critical need for a platform that allows students to apply their knowledge, develop entrepreneurial skills, and gain the confidence to innovate.
            </p>
             <div className="flex items-start gap-4 rounded-lg border border-primary/20 bg-primary/5 p-4">
               <AlertTriangle className="h-8 w-8 text-primary mt-1" />
               <div>
                  <h3 className="font-semibold text-primary">The Core Challenge</h3>
                  <p className="text-muted-foreground text-sm">
                    Students lack a structured environment to experiment, fail, and learn from hands-on project development outside the conventional classroom setting. This centre directly addresses that gap.
                  </p>
               </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
