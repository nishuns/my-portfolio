import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Globe, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import aboutImage from "@assets/stock_images/professional_contact_1d5a5595.jpg";
import careerImage from "@assets/stock_images/career_office_profes_ebef5932.jpg";
import achievementImage from "@assets/stock_images/achievement_trophy_s_458aad06.jpg";
import skillImage from "@assets/stock_images/technology_coding_pr_27cb5448.jpg";
import blogImage from "@assets/stock_images/blogging_writing_cre_13f47dae.jpg";
import projectImage from "@assets/stock_images/projects_collaborati_74b9e3d8.jpg";
import FontSwitcher from "@/components/FontSwitcher";
import MouseTrail from "@/components/MouseTrail";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";

const sections = [
  { id: "about", title: "About Me", bg: "bg-[#4B5D7B]", image: aboutImage },
  { id: "career", title: "Careers", bg: "bg-[#D97642]", image: careerImage },
  { id: "achievements", title: "Achievements", bg: "bg-[#8B7AB8]", image: achievementImage },
  { id: "skills", title: "Skill", bg: "bg-[#7B68AB]", image: skillImage },
  { id: "blogs", title: "Blogs", bg: "bg-[#5A8FA3]", image: blogImage },
  { id: "projects", title: "Projects", bg: "bg-[#5B9BD5]", image: projectImage },
];

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const handleResumeClick = () => {
    console.log("View Resume clicked");
  };

  const handleSocialClick = (platform: string) => {
    console.log(`${platform} clicked`);
  };

  const handleSectionClick = (sectionId: string) => {
    setActiveSection(sectionId);
  };

  const handleBack = () => {
    setActiveSection(null);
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

  const activeSectionData = sections.find(s => s.id === activeSection);

  const renderSectionContent = (sectionId: string) => {
    switch (sectionId) {
      case 'about':
        return <Contact />;
      case 'career':
        return <Experience />;
      case 'skills':
        return <Skills />;
      case 'projects':
        return <Projects />;
      case 'achievements':
        return (
          <div className="p-12">
            <h2 className="text-4xl font-light mb-6 text-white">Achievements</h2>
            <p className="text-white/70 text-lg">Coming soon...</p>
          </div>
        );
      case 'blogs':
        return (
          <div className="p-12">
            <h2 className="text-4xl font-light mb-6 text-white">Blogs</h2>
            <p className="text-white/70 text-lg">Coming soon...</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <MouseTrail />
      <div className="fixed inset-0 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
        {/* Left Column - Fixed Intro */}
        <div className={`flex flex-col justify-center items-start px-12 md:px-16 lg:px-24 bg-background overflow-hidden transition-all duration-700 ${
          activeSection ? 'opacity-0 -translate-x-full' : 'opacity-100 translate-x-0'
        }`}>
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

        {/* Right Column - Vertical Scroll Sections with Parallax OR Active Section */}
        <div className="relative h-full overflow-hidden">
          {/* Scrollable Sections */}
          <div 
            id="right-column" 
            className={`h-full overflow-y-auto snap-y snap-mandatory transition-all duration-700 ${
              activeSection ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          >
            {sections.map((section, index) => {
              const sectionOffset = index * window.innerHeight;
              const parallaxOffset = (scrollY - sectionOffset) * 0.5;
              
              return (
                <div
                  key={section.id}
                  onClick={() => handleSectionClick(section.id)}
                  className={`h-screen w-full ${section.bg} cursor-pointer group snap-start snap-always relative overflow-hidden`}
                  data-testid={`section-${section.id}`}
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
              );
            })}
          </div>

          {/* Active Section - Slides in from right */}
          {activeSection && activeSectionData && (
            <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2 animate-in slide-in-from-right duration-700">
              {/* Left - Minimized Section Preview */}
              <div className={`relative ${activeSectionData.bg} overflow-hidden`}>
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${activeSectionData.image})`,
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <h2 className="text-4xl md:text-5xl font-light text-white">
                    {activeSectionData.title}
                  </h2>
                </div>
                
                {/* Back Button */}
                <button
                  onClick={handleBack}
                  className="absolute top-8 left-8 flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-md text-white transition-colors z-20"
                  data-testid="button-back"
                >
                  <ArrowLeft className="w-5 h-5" />
                  Back
                </button>
              </div>

              {/* Right - Section Content */}
              <div className="bg-[#1a1f2e] overflow-y-auto">
                {renderSectionContent(activeSection)}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
