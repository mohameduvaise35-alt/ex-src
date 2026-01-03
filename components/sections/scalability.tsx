import * as React from "react";
import { AnimatedSection } from "@/components/animated-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Building, Building2, Milestone, ArrowRight } from "lucide-react";

const scalabilityPlan = [
  {
    icon: <Building className="h-10 w-10 text-primary" />,
    title: "Phase 1: Pilot Program",
    description: "Launch within the Computer Science department as a pilot to refine the process, build case studies, and establish a foundational framework."
  },
  {
    icon: <Building2 className="h-10 w-10 text-primary" />,
    title: "Phase 2: Inter-Departmental Expansion",
    description: "Expand to include students from Engineering, Business, and Design departments, fostering cross-disciplinary collaboration on projects."
  },
  {
    icon: <Milestone className="h-10 w-10 text-primary" />,
    title: "Phase 3: College-Wide Ecosystem",
    description: "Establish a fully-fledged, college-wide innovation ecosystem with dedicated resources, industry partnerships, and a formal pathway to entrepreneurship."
  },
];

export default function ScalabilitySection() {
  return (
    <section id="scalability" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
            Scalability & Growth Plan
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our vision extends beyond a single department. We have a clear, phased approach to scale this initiative into a campus-wide engine for innovation and entrepreneurship.
          </p>
        </AnimatedSection>
        <div className="mt-12 grid grid-cols-1 items-center gap-4 md:grid-cols-5">
          {scalabilityPlan.map((phase, index) => (
            <React.Fragment key={phase.title}>
              <AnimatedSection delay={index * 150} className="md:col-span-2 lg:col-span-1">
                <Card className="h-full text-center hover:shadow-xl transition-shadow">
                  <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                      {phase.icon}
                    </div>
                    <CardTitle>{phase.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{phase.description}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
              {index < scalabilityPlan.length - 1 && (
                <div className="hidden md:flex justify-center items-center">
                    <ArrowRight className="h-12 w-12 text-accent/50" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
