import { Github, Linkedin, Twitter, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (platform: string) => {
    console.log(`${platform} clicked from footer`);
    // TODO: Add actual social media links
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-display text-2xl text-foreground mb-4">Portfolio</h3>
            <p className="text-muted-foreground">
              Building exceptional digital experiences with modern technologies.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              <button
                onClick={() => scrollToSection("projects")}
                className="block text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-footer-projects"
              >
                Projects
              </button>
              <button
                onClick={() => scrollToSection("skills")}
                className="block text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-footer-skills"
              >
                Skills
              </button>
              <button
                onClick={() => scrollToSection("experience")}
                className="block text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-footer-experience"
              >
                Experience
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="block text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-footer-contact"
              >
                Contact
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex gap-4">
              <button
                onClick={() => handleSocialClick("GitHub")}
                className="hover-elevate active-elevate-2 p-2 rounded-md"
                data-testid="button-footer-github"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-foreground" />
              </button>
              <button
                onClick={() => handleSocialClick("LinkedIn")}
                className="hover-elevate active-elevate-2 p-2 rounded-md"
                data-testid="button-footer-linkedin"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-5 h-5 text-foreground" />
              </button>
              <button
                onClick={() => handleSocialClick("Twitter")}
                className="hover-elevate active-elevate-2 p-2 rounded-md"
                data-testid="button-footer-twitter"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-foreground" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm" data-testid="text-copyright">
              © {currentYear} Portfolio. All rights reserved.
            </p>
            <p className="text-muted-foreground text-sm flex items-center gap-2">
              Built with <Heart className="w-4 h-4 text-primary fill-primary" /> and modern web technologies
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
