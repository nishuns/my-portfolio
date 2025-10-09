import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, Globe, ArrowLeft, Phone, MapPin, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import FontSwitcher from "@/components/FontSwitcher";
import MouseTrail from "@/components/MouseTrail";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";

interface PortfolioConfig {
  personal: {
    name: string;
    title: string;
    tagline: string;
    bio: string;
    email: string;
    phone: string;
    location: string;
    experience: string;
    specialization: string;
    detailedBio: string;
    professionalFocus: string;
  };
  social: {
    github: string;
    linkedin: string;
    email: string;
    portfolio: string;
  };
  sections: Array<{
    id: string;
    title: string;
    bg: string;
    image: string;
    type: string;
  }>;
  experience: any[];
  skills: any[];
  projects: any[];
  achievements: any[];
  blogs: any[];
}

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [isExiting, setIsExiting] = useState(false);

  const { data: config, isLoading } = useQuery<PortfolioConfig>({
    queryKey: ['/portfolio-config.json'],
  });

  if (isLoading || !config) {
    return (
      <div className="flex items-center justify-center h-screen bg-background">
        <div className="text-2xl">Loading...</div>
      </div>
    );
  }

  const sections = config.sections;

  const handleResumeClick = () => {
    console.log("View Resume clicked");
  };

  const handleSocialClick = (platform: string) => {
    console.log(`${platform} clicked`);
  };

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
    const section = sections.find(s => s.id === sectionId);
    if (!section) return null;

    switch (section.type) {
      case 'about':
        return (
          <div className="p-12 text-white">
            <h1 className="text-5xl md:text-6xl font-light mb-4">{section.title}</h1>
            <p className="text-xl text-white/70 mb-12">{config.personal.title}</p>
            
            <p className="text-lg text-white/80 mb-12 leading-relaxed max-w-3xl">
              {config.personal.detailedBio}
            </p>

            <h2 className="text-3xl font-light mb-6">Contact Information</h2>
            <div className="space-y-4 mb-12">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-white/70" />
                <span className="text-white/80">{config.personal.phone}</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-white/70" />
                <span className="text-white/80">{config.personal.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-white/70" />
                <span className="text-white/80">{config.personal.location}</span>
              </div>
            </div>

            <h2 className="text-3xl font-light mb-6">Professional Focus</h2>
            <p className="text-lg text-white/80 leading-relaxed max-w-3xl">
              {config.personal.professionalFocus}
            </p>
          </div>
        );
      case 'experience':
        return <Experience data={config.experience} />;
      case 'skills':
        return <Skills data={config.skills} />;
      case 'projects':
        return <Projects data={config.projects} />;
      case 'achievements':
        return (
          <div className="p-12">
            <h2 className="text-4xl font-light mb-6 text-white">{section.title}</h2>
            {config.achievements.length > 0 ? (
              <div className="space-y-6">
                {config.achievements.map((achievement) => (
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
            {config.blogs.length > 0 ? (
              <div className="space-y-6">
                {config.blogs.map((blog) => (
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
        <div className={`absolute inset-0 grid grid-cols-1 md:grid-cols-2 overflow-hidden transition-all duration-700 ${
          activeSection ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}>
          {/* Left Column - Fixed Intro */}
          <div className="flex flex-col justify-center items-start px-12 md:px-16 lg:px-24 bg-background overflow-hidden">
            <div className="max-w-xl">
              <h1 className="text-6xl md:text-7xl lg:text-8xl text-foreground mb-12 leading-relaxed">
                {config.personal.tagline.split('. ').map((line, i) => (
                  <span key={i}>
                    {line}.
                    {i < config.personal.tagline.split('. ').length - 1 && <br />}
                  </span>
                ))}
              </h1>

              <p className="text-sm md:text-base text-muted-foreground mb-8 leading-relaxed max-w-md">
                {config.personal.bio}
              </p>

              <div className="flex gap-4 mb-12">
                <a
                  href={config.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-elevate active-elevate-2 p-2 rounded-md"
                  data-testid="button-github"
                  aria-label="GitHub"
                >
                  <Github className="w-5 h-5 text-foreground" />
                </a>
                <a
                  href={config.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-elevate active-elevate-2 p-2 rounded-md"
                  data-testid="button-linkedin"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5 text-foreground" />
                </a>
                <a
                  href={config.social.email}
                  className="hover-elevate active-elevate-2 p-2 rounded-md"
                  data-testid="button-email"
                  aria-label="Email"
                >
                  <Mail className="w-5 h-5 text-foreground" />
                </a>
                <a
                  href={config.social.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover-elevate active-elevate-2 p-2 rounded-md"
                  data-testid="button-portfolio"
                  aria-label="Portfolio"
                >
                  <Globe className="w-5 h-5 text-foreground" />
                </a>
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
                <div
                  key={section.id}
                  onClick={() => handleSectionClick(section.id)}
                  className={`h-screen w-full ${section.bg} cursor-pointer group snap-start snap-always relative overflow-hidden`}
                  data-testid={`section-${section.id}`}
                >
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
        </div>

        {/* Section Detail View - Split Screen */}
        {activeSection && activeSectionData && (
          <div className="absolute inset-0 grid grid-cols-1 md:grid-cols-2">
            {/* Left - Section Summary Card */}
            <div className={`bg-background flex flex-col justify-center px-12 md:px-16 lg:px-20 relative ${
              isExiting ? 'animate-out slide-out-to-left duration-700' : 'animate-in slide-in-from-left duration-700'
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
                  {activeSectionData.title === "About Me" ? `About\n${config.personal.name.split(' ')[0]}` : activeSectionData.title}
                </h1>
                <p className="text-lg text-muted-foreground mb-8">{config.personal.title}</p>

                <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                  {config.personal.professionalFocus}
                </p>

                <div className="space-y-4 mb-8 text-sm">
                  <div className="flex justify-between items-center pb-2 border-b border-border">
                    <span className="text-muted-foreground">Experience</span>
                    <span className="text-foreground">{config.personal.experience}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-border">
                    <span className="text-muted-foreground">Phone</span>
                    <span className="text-foreground">{config.personal.phone}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-border">
                    <span className="text-muted-foreground">Specialization</span>
                    <span className="text-foreground">{config.personal.specialization}</span>
                  </div>
                  <div className="flex justify-between items-center pb-2 border-b border-border">
                    <span className="text-muted-foreground">Location</span>
                    <span className="text-foreground">{config.personal.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Button variant="default" className="bg-foreground text-background hover:bg-foreground/90">
                    SHADOWS
                  </Button>
                  <span className="text-sm text-muted-foreground">{config.personal.email}</span>
                </div>
              </div>
            </div>

            {/* Right - Section Content */}
            <div className={`bg-[#1a1f2e] overflow-y-auto ${
              isExiting ? 'animate-out slide-out-to-right duration-700' : 'animate-in slide-in-from-right duration-700'
            }`}>
              {renderSectionContent(activeSection)}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
