import { AnimatedSection } from "@/components/animated-section";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Medal, Target, TrendingUp } from "lucide-react";

const futureGoals = [
  "Establish industry partnerships for mentorship and funding.",
  "Develop a formal credit system for student participation.",
  "Host a college-wide annual 'Innovation Showcase' event.",
  "Secure a dedicated, state-of-the-art physical space on campus."
];

const whyItMatters = [
  {
    icon: <Medal className="h-8 w-8 text-accent" />,
    title: "Enhancing College Reputation",
    description: "Positioning the college as a forward-thinking institution that champions innovation and prepares students for the future of work."
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-accent" />,
    title: "Driving Student Success",
    description: "Equipping students with in-demand skills and real-world experience, leading to improved employability and entrepreneurial ventures."
  },
  {
    icon: <Target className="h-8 w-8 text-accent" />,
    title: "Long-Term Impact",
    description: "Creating a sustainable ecosystem of innovation that fosters a culture of problem-solving and contributes to the knowledge economy."
  },
];


export default function FutureGoalsSection() {
  return (
    <section id="vision" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          
          <AnimatedSection>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">Future Goals & Vision</h2>
              <p className="text-muted-foreground md:text-xl/relaxed">
                Our ambition is to cultivate a self-sustaining innovation hub that becomes an integral part of our college's identity. We envision a future where every student has the opportunity to turn their ideas into reality.
              </p>
            </div>
            <div className="mt-8 space-y-4">
              {futureGoals.map((goal, index) => (
                <div key={index} className="flex items-start gap-4">
                  <CheckCircle2 className="mt-1 h-5 w-5 flex-shrink-0 text-primary" />
                  <p className="text-foreground">{goal}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
          
          <AnimatedSection delay={200}>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">Why This Matters</h2>
              <p className="text-muted-foreground md:text-xl/relaxed">
                This student-led initiative is more than a club; it's a strategic investment in our college's future and our students' success.
              </p>
            </div>
            <div className="mt-8 grid gap-6">
              {whyItMatters.map((item, index) => (
                <Card key={index} className="bg-white/70">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      {item.icon}
                      <div>
                        <h3 className="text-lg font-bold">{item.title}</h3>
                        <p className="text-muted-foreground mt-1">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
}
