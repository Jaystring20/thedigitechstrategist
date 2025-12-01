import { Linkedin, Twitter } from 'lucide-react';
import logoFull from '@/assets/logo-full.png';

export function Footer() {
  return (
    <footer className="py-12 bg-card border-t border-border">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-4">
            <img
              src={logoFull}
              alt="The DigiTech Strategist"
              className="h-16 w-auto"
            />
            <p className="text-sm text-muted-foreground text-center md:text-left max-w-sm">
              <strong className="text-foreground">Jeremiah Adeyemi</strong> | The DigiTech Strategist
              <br />
              Building Agency. Bridging Gaps. Empowering Growth.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/jeremiah-adeyemi-b623b1100/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-colors"
              aria-label="Twitter/X"
            >
              <Twitter className="h-5 w-5" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Jeremiah Adeyemi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
