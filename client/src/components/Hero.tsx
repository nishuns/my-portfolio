import { Github, Linkedin, Mail, Globe, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "/stock_images/about.png";

export default function Hero() {
  const handleResumeClick = () => {
    console.log("View Resume clicked");
    // TODO: Add resume download/view functionality
  };

  const handleSocialClick = (platform: string) => {
    console.log(`${platform} clicked`);
    // TODO: Add actual social media links
  };

  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  return (
    <section className="fixed inset-0 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
      {/* Left Panel - White Background - Fixed */}
      <div className="flex flex-col justify-center items-start px-12 md:px-16 lg:px-24 bg-background overflow-hidden">
        <div className="max-w-xl">
          <h1 className="text-6xl md:text-7xl lg:text-8xl text-foreground mb-12 leading-relaxed">
            Create.
            <br />
            Think.
            <br />
            Innovate.
          </h1>

          <p className="text-sm md:text-base text-muted-foreground mb-8 leading-relaxed max-w-md">
            Hi! I'm Nischay Sharma, a Full Stack Developer with 4+ years of
            experience building AI-powered learning ecosystems, immersive 3D
            experiences, and scalable web applications.
          </p>

          <div className="flex gap-4 mb-12">
            <button
              onClick={() => handleSocialClick("GitHub")}
              className="hover-elevate active-elevate-2 p-2 rounded-md"
              data-testid="button-github"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 text-foreground" />
            </button>
            <button
              onClick={() => handleSocialClick("LinkedIn")}
              className="hover-elevate active-elevate-2 p-2 rounded-md"
              data-testid="button-linkedin"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5 text-foreground" />
            </button>
            <button
              onClick={() => handleSocialClick("Email")}
              className="hover-elevate active-elevate-2 p-2 rounded-md"
              data-testid="button-email"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 text-foreground" />
            </button>
            <button
              onClick={() => handleSocialClick("Portfolio")}
              className="hover-elevate active-elevate-2 p-2 rounded-md"
              data-testid="button-portfolio"
              aria-label="Portfolio"
            >
              <Globe className="w-5 h-5 text-foreground" />
            </button>
          </div>

          <div className="relative inline-block group">
            <Button
              variant="outline"
              onClick={handleResumeClick}
              className="shadow-lg hover-elevate"
              data-testid="button-view-resume"
            >
              View Resume
            </Button>
            <button
              onClick={() => {
                const isShadows = document.documentElement.classList.contains('font-shadows');
                const newFont = isShadows ? 'font-inter' : 'font-shadows';
                document.documentElement.className = newFont;
                localStorage.setItem("preferred-font", newFont);
              }}
              className="absolute -bottom-10 left-0 text-[10px] uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground transition-colors duration-300 flex items-center gap-2 group/shadow"
            >
              <div className="w-8 h-[1px] bg-muted-foreground/30 group-hover/shadow:w-12 transition-all duration-300" />
              SHADOWS
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel - Dark Atmospheric Image - Fixed */}
      <div className="relative bg-[#1a1f2e] overflow-hidden">
        <img
          src={heroImage}
          alt="Atmospheric workspace"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1a1f2e]/80" />

        <div className="absolute top-12 right-12 md:top-16 md:right-16">
          <h2 className="font-neon text-4xl md:text-5xl lg:text-7xl font-extrabold text-white/20 tracking-widest leading-tight">
            THINK
            <br />
            INNOVATE
            <br />
            CREATE
          </h2>
        </div>

        <div className="absolute bottom-32 right-12 md:bottom-40 md:right-16">
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-light text-white">
            About Me
          </h3>
        </div>

        <button
          onClick={scrollToNext}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hover-elevate active-elevate-2 p-4 rounded-md"
          data-testid="button-scroll-down"
          aria-label="Scroll down"
        >
          <span className="text-white text-xs tracking-widest">SCROLL DOWN</span>
          <ChevronDown className="w-5 h-5 text-white animate-bounce" />
        </button>
      </div>
    </section>
  );
}
