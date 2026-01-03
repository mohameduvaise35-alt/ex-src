import { AnimatedSection } from "@/components/animated-section";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const teamMembers = [
  { name: 'Priya Sharma', role: 'Lead Coordinator', avatarId: 'team-member-1', initials: 'PS' },
  { name: 'Amit Singh', role: 'Technical Lead', avatarId: 'team-member-2', initials: 'AS' },
  { name: 'Rohan Mehta', role: 'Outreach Lead', avatarId: 'team-member-3', initials: 'RM' },
  { name: 'Sunita Rao', role: 'Operations Lead', avatarId: 'team-member-4', initials: 'SR' },
];

export default function IntroductionSection() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <AnimatedSection>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-primary">
                A Student-Driven Initiative
              </h2>
              <p className="text-muted-foreground md:text-xl/relaxed">
                The Innovation and Incubation Centre is a ground-up initiative, conceived and led by proactive students from the Department of Computer Science & Engineering. Our mission is to create a dynamic ecosystem for innovation that is accessible to all students, regardless of their academic background.
              </p>
              <p className="text-muted-foreground md:text-xl/relaxed">
                We believe that the most impactful learning happens when students are empowered to take ownership of their education. Our team is dedicated to building a supportive community where curiosity is encouraged, collaboration is key, and failure is seen as a stepping stone to success.
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <div className="space-y-4">
               <h3 className="text-2xl font-bold tracking-tight text-primary">Meet the Core Team</h3>
               <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-2">
                 {teamMembers.map((member) => {
                   const image = PlaceHolderImages.find(p => p.id === member.avatarId);
                   return (
                     <div key={member.name} className="flex flex-col items-center space-y-2 text-center">
                       <Avatar className="h-24 w-24 border-2 border-accent">
                         <AvatarImage src={image?.imageUrl} alt={member.name} data-ai-hint={image?.imageHint} />
                         <AvatarFallback>{member.initials}</AvatarFallback>
                       </Avatar>
                       <div>
                         <p className="font-semibold">{member.name}</p>
                         <p className="text-sm text-muted-foreground">{member.role}</p>
                       </div>
                     </div>
                   );
                 })}
               </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
