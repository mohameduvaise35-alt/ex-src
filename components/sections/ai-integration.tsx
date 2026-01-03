import { AnimatedSection } from "@/components/animated-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, Bot, BookOpen } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const aiTools = [
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: "AI as a Co-Pilot",
    description: "Students will leverage AI-powered coding assistants to write cleaner code faster, debug complex problems, and learn best practices in software development, accelerating their project timelines."
  },
  {
    icon: <Cpu className="h-8 w-8 text-primary" />,
    title: "AI as a Mentor",
    description: "Generative AI tools will serve as research mentors, helping students brainstorm ideas, analyze market trends, and synthesize information, fostering a data-driven approach to innovation."
  },
  {
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    title: "AI as a Tutor",
    description: "Personalized learning paths are created using AI tutors that adapt to each student's pace. It helps them master new technologies and concepts on-demand, from machine learning to project management."
  }
];

const aiIntegrationImage = PlaceHolderImages.find(p => p.id === "ai-integration-image");

export default function AiIntegrationSection() {
  return (
    <section id="ai-integration" className="w-full py-12 md:py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">AI and Technology as Learning Support</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We integrate cutting-edge AI not as a replacement for human intellect, but as a powerful catalyst for learning and creativity. Our approach empowers students to work smarter, learn faster, and innovate more effectively.
          </p>
        </AnimatedSection>
        
        <div className="mx-auto grid max-w-5xl items-center gap-8 py-12 lg:grid-cols-2 lg:gap-12">
          <AnimatedSection>
            {aiIntegrationImage && (
              <Image
                src={aiIntegrationImage.imageUrl}
                alt={aiIntegrationImage.description}
                data-ai-hint={aiIntegrationImage.imageHint}
                width={600}
                height={400}
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full"
              />
            )}
          </AnimatedSection>
          <div className="flex flex-col justify-center space-y-4">
            <ul className="grid gap-6">
              {aiTools.map((tool, index) => (
                <li key={tool.title}>
                  <AnimatedSection delay={index * 100}>
                    <div className="grid gap-1">
                      <div className="flex items-center gap-4">
                        {tool.icon}
                        <h3 className="text-xl font-bold">{tool.title}</h3>
                      </div>
                      <p className="text-muted-foreground">
                        {tool.description}
                      </p>
                    </div>
                  </AnimatedSection>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
