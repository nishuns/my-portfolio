import { useState } from "react";
import { Github, Linkedin, Mail, Globe, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/Dark_atmospheric_workspace_photo_8909d7e7.png";
import FontSwitcher from "@/components/FontSwitcher";

const sections = [
  { title: "About Me", path: "/about", bg: "bg-[#4B5D7B]" },
  { title: "Careers", path: "/career", bg: "bg-[#D97642]" },
  { title: "Achievements", path: "/achievements", bg: "bg-[#8B7AB8]" },
  { title: "Skill", path: "/skills", bg: "bg-[#7B68AB]" },
  { title: "Blogs", path: "/blogs", bg: "bg-[#5A8FA3]" },
  { title: "Projects", path: "/projects", bg: "bg-[#5B9BD5]" },
];

export default function Home() {
  const [currentIndex, setCurrentIndex] = useState(5); // Start with Projects

  const handleResumeClick = () => {
    console.log("View Resume clicked");
  };

  const handleSocialClick = (platform: string) => {
    console.log(`${platform} clicked`);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % sections.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + sections.length) % sections.length);
  };

  const currentSection = sections[currentIndex];

  return (
    <div className="fixed inset-0 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
      {/* Left Column - Fixed Intro */}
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

          <Button
            variant="outline"
            onClick={handleResumeClick}
            className="shadow-lg"
            data-testid="button-view-resume"
          >
            View Resume
          </Button>
        </div>

        {/* Font Switcher */}
        <div className="absolute bottom-8 left-8">
          <FontSwitcher />
        </div>
      </div>

      {/* Right Column - Full Height Section Carousel */}
      <div className="relative h-full overflow-hidden">
        <Link href={currentSection.path}>
          <div
            className={`absolute inset-0 ${currentSection.bg} bg-cover bg-center cursor-pointer group`}
            style={{
              backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${heroImage})`
            }}
            data-testid={`section-${currentSection.title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-white group-hover:scale-105 transition-transform duration-300">
                {currentSection.title}
              </h2>
            </div>
            <div className={`absolute inset-0 ${currentSection.bg} opacity-40 group-hover:opacity-50 transition-opacity duration-300`}></div>
          </div>
        </Link>

        {/* Navigation Arrows */}
        <button
          onClick={goToPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors z-10"
          data-testid="button-prev"
          aria-label="Previous section"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors z-10"
          data-testid="button-next"
          aria-label="Next section"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Navigation Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {sections.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex ? 'bg-white w-8' : 'bg-white/50'
              }`}
              data-testid={`dot-${index}`}
              aria-label={`Go to section ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
