import { AnimatedSection } from "@/components/animated-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Rocket, Search, Wrench } from "lucide-react";

const processSteps = [
  {
    icon: <Search className="h-8 w-8 text-accent" />,
    title: "1. Curiosity & Skill Development",
    description: "The journey begins with workshops and bootcamps on emerging technologies. Students explore their interests and acquire foundational skills, igniting their curiosity for innovation.",
  },
  {
    icon: <Lightbulb className="h-8 w-8 text-accent" />,
    title: "2. Idea Formation",
    description: "Through brainstorming sessions and mentorship, students identify real-world problems and formulate innovative solutions. Teams are formed around shared passions and complementary skills.",
  },
  {
    icon: <Wrench className="h-8 w-8 text-accent" />,
    title: "3. MVP Building",
    description: "Teams enter an intensive development phase to build a Minimum Viable Product (MVP). They receive technical guidance, project management support, and regular feedback from mentors.",
  },
  {
    icon: <Rocket className="h-8 w-8 text-accent" />,
    title: "4. Showcase & Launch",
    description: "Completed projects are presented to faculty, industry experts, and potential investors at a final showcase. This provides a platform for feedback, recognition, and future opportunities.",
  },
];

export default function IncubationProcessSection() {
  return (
    <section id="process" className="w-full py-12 md:py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
            The Incubation Process
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our structured, four-step process guides students from a spark of curiosity to a fully realized product, ensuring a comprehensive learning and development experience.
          </p>
        </AnimatedSection>
        <div className="relative mt-12">
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-border hidden md:block" aria-hidden="true"></div>
          {processSteps.map((step, index) => (
            <AnimatedSection key={step.title} delay={index * 100}>
              <div className="relative mb-8 md:mb-16">
                <div className="md:flex items-center md:justify-center">
                   <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:text-left'} md:order-${index % 2 === 0 ? 1 : 2}`}>
                    <Card className="w-full">
                       <CardHeader className="flex-row items-center gap-4 space-y-0">
                         {step.icon}
                         <CardTitle>{step.title}</CardTitle>
                       </CardHeader>
                       <CardContent>
                         <p className="text-muted-foreground">{step.description}</p>
                       </CardContent>
                     </Card>
                   </div>
                   <div className="hidden md:block absolute left-1/2 -translate-x-1/2 bg-background p-1 rounded-full border-4 border-primary">
                    <div className="h-3 w-3 rounded-full bg-primary"></div>
                   </div>
                   <div className={`md:w-1/2 md:order-${index % 2 === 0 ? 2 : 1}`}></div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
