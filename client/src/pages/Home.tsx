import { useEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import MouseTrail from "@/components/MouseTrail";
import Hero from "@/components/hero/Hero";
import Section from "@/components/layout/Section";
import About from "@/components/about/About";
import Experience from "@/components/experience/Experience";
import Skills from "@/components/skills/Skills";
import Projects from "@/components/projects/Projects";
import Contact from "@/components/contact/Contact";
import { usePortfolioConfig } from "@/hooks/use-portfolio-config";

export default function Home() {
  const { data: portfolioConfig, isLoading } = usePortfolioConfig();
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isExiting, setIsExiting] = useState(false);

  if (isLoading || !portfolioConfig) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#1a1f2e]">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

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

  const handleSectionClick = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsExiting(false);
  };

  const handleBack = () => {
    setIsExiting(true);
    setTimeout(() => {
      setActiveSection(null);
      setIsExiting(false);
    }, 700); // Match animation duration
  };

  const sections = portfolioConfig.sections;
  const activeSectionData = sections.find((s: any) => s.id === activeSection);

  const renderSectionContent = (sectionId: string) => {
    const section = sections.find((s: any) => s.id === sectionId);
    if (!section) return null;

    switch (section.type) {
      case 'about':
        return <About portfolioConfig={portfolioConfig} title={section.title} />;
      case 'experience':
        return <Experience data={portfolioConfig.experience} />;
      case 'skills':
        return <Skills data={portfolioConfig.skills} />;
      case 'projects':
        return <Projects data={portfolioConfig.projects} />;
      case 'achievements':
        return (
          <div className="p-12">
            <h2 className="text-4xl font-light mb-6 text-white">{section.title}</h2>
            {portfolioConfig.achievements.length > 0 ? (
              <div className="space-y-6">
                {portfolioConfig.achievements.map((achievement: any) => (
                  <div key={achievement.id} className="border-l-4 border-white/30 pl-6">
                    <h3 className="text-2xl font-light text-white mb-2">{achievement.title}</h3>
                    <p className="text-white/70 mb-2">{achievement.year}</p>
                    <p className="text-white/80">{achievement.description}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-white/70 text-lg">Coming soon...</p>
            )}
          </div>
        );
      case 'blogs':
        return (
          <div className="p-12">
            <h2 className="text-4xl font-light mb-6 text-white">{section.title}</h2>
            {portfolioConfig.blogs.length > 0 ? (
              <div className="space-y-6">
                {portfolioConfig.blogs.map((blog: any) => (
                  <div key={blog.id} className="border-l-4 border-white/30 pl-6">
                    <h3 className="text-2xl font-light text-white mb-2">{blog.title}</h3>
                    <p className="text-white/70 mb-2">{blog.date}</p>
                    <p className="text-white/80 mb-4">{blog.description}</p>
                    <a href={blog.url} className="text-blue-400 hover:text-blue-300">Read More →</a>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-white/70 text-lg">Coming soon...</p>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <MouseTrail />
      <div className="fixed inset-0">
        {/* Main View - Intro + Scrollable Sections */}
        <div className={`absolute inset-0 grid grid-cols-1 md:grid-cols-2 overflow-hidden transition-all duration-700 ${activeSection ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}>
          {/* Left Column - Fixed Intro */}
          <Hero portfolioConfig={portfolioConfig} />

          {/* Right Column - Vertical Scroll Sections with Parallax */}
          <div id="right-column" className="h-full overflow-y-auto snap-y snap-mandatory">
            {sections.map((section: any, index: number) => (
              <Section
                key={section.id}
                id={section.id}
                title={section.title}
                bg={section.bg}
                image={section.image}
                scrollY={scrollY}
                index={index}
                onClick={() => handleSectionClick(section.id)}
              />
            ))}
          </div>
        </div>

        {/* Section Detail View - Split Screen */}
        {activeSection && activeSectionData && (
          <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2">
            {/* Left - Section Summary Card */}
            <div className={`bg-background flex flex-col justify-center px-12 md:px-16 lg:px-20 relative ${isExiting ? 'animate-out slide-out-to-left duration-700' : 'animate-in slide-in-from-left duration-700'
              }`}>
              <button
                onClick={handleBack}
                className="absolute top-8 left-8 flex items-center gap-2 text-foreground/70 hover:text-foreground transition-colors"
                data-testid="button-back"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className="max-w-md">
                <h1 className="text-5xl md:text-6xl font-light text-foreground mb-4">
                  {activeSectionData.title === "About Me" ? `About\n${portfolioConfig.personal.name.split(' ')[0]}` : activeSectionData.title}
                </h1>
                <p className="text-lg text-muted-foreground mb-8">{portfolioConfig.personal.title}</p>

                <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                  {portfolioConfig.personal.professionalFocus}
                </p>

                <div className="space-y-4 mb-8 text-sm">
                  <div className="flex justify-between items-center pb-2 border-b border-border">
                    <span className="text-muted-foreground">Experience</span>
                    <span className="text-foreground">{portfolioConfig.personal.experience}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-border">
                    <span className="text-muted-foreground">Phone</span>
                    <span className="text-foreground">{portfolioConfig.personal.phone}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-border">
                    <span className="text-muted-foreground">Specialization</span>
                    <span className="text-foreground">{portfolioConfig.personal.specialization}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-border">
                    <span className="text-muted-foreground">Location</span>
                    <span className="text-foreground">{portfolioConfig.personal.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Button variant="default" className="bg-foreground text-background hover:bg-foreground/90">
                    SHADOWS
                  </Button>
                  <span className="text-sm text-muted-foreground">{portfolioConfig.personal.email}</span>
                </div>
              </div>
            </div>

            {/* Right - Section Content */}
            <div className={`bg-[#1a1f2e] overflow-y-auto ${isExiting ? 'animate-out slide-out-to-right duration-700' : 'animate-in slide-in-from-right duration-700'
              }`}>
              {renderSectionContent(activeSection)}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
