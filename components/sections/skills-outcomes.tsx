import { AnimatedSection } from "@/components/animated-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Code, Users, BrainCircuit } from "lucide-react";

const outcomes = [
  {
    icon: <Code className="h-8 w-8 text-primary" />,
    title: "Technical Skills",
    skills: ["Web & App Development", "Data Science & ML", "Cloud Computing", "UI/UX Design Principles"],
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: "Non-Technical Skills",
    skills: ["Project Management", "Public Speaking", "Team Collaboration", "Critical Thinking"],
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-primary" />,
    title: "AI Literacy",
    skills: ["Understanding ML Models", "Ethical AI Principles", "Prompt Engineering", "AI Tool Integration"],
  },
];

export default function SkillsOutcomesSection() {
  return (
    <section id="outcomes" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <AnimatedSection className="flex flex-col items-center justify-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
            Skills & Learning Outcomes
          </h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Participation in the centre provides a holistic learning experience, developing a blend of technical prowess, soft skills, and future-ready AI literacy essential for modern careers.
          </p>
        </AnimatedSection>
        <div className="mx-auto mt-12 grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3">
          {outcomes.map((outcome, index) => (
            <AnimatedSection key={outcome.title} delay={index * 100}>
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    {outcome.icon}
                    <CardTitle>{outcome.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {outcome.skills.map((skill) => (
                      <li key={skill} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-accent" />
                        <span className="text-muted-foreground">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
