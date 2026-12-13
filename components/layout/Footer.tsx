import { social } from "@/data/social";
import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="container mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-secondary text-sm">
          &copy; {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <div className="flex gap-6">
          <a href={social.github} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-foreground transition-colors text-sm">
            GitHub
          </a>
          <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="text-secondary hover:text-foreground transition-colors text-sm">
            LinkedIn
          </a>
          <a href={`mailto:${social.email}`} className="text-secondary hover:text-foreground transition-colors text-sm">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
