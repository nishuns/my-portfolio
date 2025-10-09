import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import aboutImage from "@assets/stock_images/professional_contact_1d5a5595.jpg";
import careerImage from "@assets/stock_images/career_office_profes_ebef5932.jpg";
import achievementImage from "@assets/stock_images/achievement_trophy_s_458aad06.jpg";
import skillImage from "@assets/stock_images/technology_coding_pr_27cb5448.jpg";
import blogImage from "@assets/stock_images/blogging_writing_cre_13f47dae.jpg";
import projectImage from "@assets/stock_images/projects_collaborati_74b9e3d8.jpg";
import FontSwitcher from "@/components/FontSwitcher";
import MouseTrail from "@/components/MouseTrail";

const sections = [
  { title: "About Me", path: "/about", bg: "bg-[#4B5D7B]", image: aboutImage },
  { title: "Careers", path: "/career", bg: "bg-[#D97642]", image: careerImage },
  { title: "Achievements", path: "/achievements", bg: "bg-[#8B7AB8]", image: achievementImage },
  { title: "Skill", path: "/skills", bg: "bg-[#7B68AB]", image: skillImage },
  { title: "Blogs", path: "/blogs", bg: "bg-[#5A8FA3]", image: blogImage },
  { title: "Projects", path: "/projects", bg: "bg-[#5B9BD5]", image: projectImage },
];

export default function Home() {
  const [scrollY, setScrollY] = useState(0);

  const handleResumeClick = () => {
    console.log("View Resume clicked");
  };

  const handleSocialClick = (platform: string) => {
    console.log(`${platform} clicked`);
  };

  useEffect(() => {
    const rightColumn = document.getElementById('right-column');
    
    const handleScroll = () => {
      if (rightColumn) {
        setScrollY(rightColumn.scrollTop);
      }
    };

    rightColumn?.addEventListener('scroll', handleScroll);
    return () => rightColumn?.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <MouseTrail />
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

      {/* Right Column - Vertical Scroll Sections with Parallax */}
      <div id="right-column" className="h-full overflow-y-auto snap-y snap-mandatory">
        {sections.map((section, index) => {
          const sectionOffset = index * window.innerHeight;
          const parallaxOffset = (scrollY - sectionOffset) * 0.5;
          
          return (
            <Link key={section.title} href={section.path}>
              <div
                className={`h-screen w-full ${section.bg} cursor-pointer group snap-start snap-always relative overflow-hidden`}
                data-testid={`section-${section.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {/* Parallax Background */}
                <div
                  className="absolute inset-0 w-full h-[120%] bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${section.image})`,
                    transform: `translateY(${parallaxOffset}px)`,
                  }}
                />
                
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <h2 className="text-5xl md:text-6xl lg:text-7xl font-light text-white group-hover:scale-105 transition-transform duration-300">
                    {section.title}
                  </h2>
                </div>
                <div className={`absolute inset-0 ${section.bg} opacity-40 group-hover:opacity-50 transition-opacity duration-300 z-0`}></div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
    </>
  );
}
