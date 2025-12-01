import { GraduationCap } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5" />
            <span className="font-heading font-semibold">Esteban Aguilar - CS Portfolio</span>
          </div>
          <p className="text-sm text-primary-foreground/80">
            © 2024-2025 | Hillsborough Community College - Computer Science Engineering
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
