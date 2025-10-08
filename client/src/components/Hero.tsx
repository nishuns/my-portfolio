import { Github, Linkedin, Mail, Globe, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Dark_atmospheric_workspace_photo_8909d7e7.png";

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
    <section className="relative h-screen grid md:grid-cols-2">
      {/* Left Panel - White Background */}
      <div className="flex flex-col justify-center items-start px-8 md:px-16 lg:px-24 py-16 bg-background">
        <div className="max-w-xl">
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-foreground mb-8 leading-tight">
            Create.
            <br />
            Think.
            <br />
            Innovate.
          </h1>

          <p className="text-base md:text-lg text-muted-foreground mb-8 leading-relaxed">
            Hi! I'm <span className="font-semibold text-foreground">Nischay Sharma</span>, a Full Stack Developer with 4+ years of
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
              <Github className="w-6 h-6 text-foreground" />
            </button>
            <button
              onClick={() => handleSocialClick("LinkedIn")}
              className="hover-elevate active-elevate-2 p-2 rounded-md"
              data-testid="button-linkedin"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6 text-foreground" />
            </button>
            <button
              onClick={() => handleSocialClick("Email")}
              className="hover-elevate active-elevate-2 p-2 rounded-md"
              data-testid="button-email"
              aria-label="Email"
            >
              <Mail className="w-6 h-6 text-foreground" />
            </button>
            <button
              onClick={() => handleSocialClick("Portfolio")}
              className="hover-elevate active-elevate-2 p-2 rounded-md"
              data-testid="button-portfolio"
              aria-label="Portfolio"
            >
              <Globe className="w-6 h-6 text-foreground" />
            </button>
          </div>

          <div className="relative inline-block">
            <Button
              variant="outline"
              size="lg"
              onClick={handleResumeClick}
              className="shadow-lg"
              data-testid="button-view-resume"
            >
              View Resume
            </Button>
            <span className="absolute -bottom-8 left-0 text-sm text-muted-foreground">
              Shadows
            </span>
          </div>
        </div>
      </div>

      {/* Right Panel - Dark Atmospheric Image */}
      <div className="relative bg-[#1a1f2e] overflow-hidden">
        <img
          src={heroImage}
          alt="Atmospheric workspace"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#1a1f2e]/80" />
        
        <div className="absolute top-8 right-8 md:top-16 md:right-16">
          <h2 className="font-neon text-3xl md:text-5xl lg:text-6xl font-extrabold text-white/30 tracking-wider leading-tight">
            THINK
            <br />
            INNOVATE
            <br />
            CREATE
          </h2>
        </div>

        <div className="absolute bottom-32 right-8 md:bottom-40 md:right-16">
          <h3 className="font-sans text-4xl md:text-6xl font-light text-white">
            About Me
          </h3>
        </div>

        <button
          onClick={scrollToNext}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 hover-elevate active-elevate-2 p-4 rounded-md"
          data-testid="button-scroll-down"
          aria-label="Scroll down"
        >
          <span className="text-white text-sm tracking-widest">SCROLL DOWN</span>
          <ChevronDown className="w-6 h-6 text-white animate-bounce" />
        </button>
      </div>
    </section>
  );
}
