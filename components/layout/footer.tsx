import { GraduationCap } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto flex items-center justify-between px-4 py-6 md:px-6">
        <div className="flex items-center gap-2">
          <GraduationCap className="h-6 w-6 text-primary" />
          <p className="text-sm font-semibold text-primary">CampusCatalyst</p>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Student Innovation Centre. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
