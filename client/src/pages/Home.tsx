import { useState } from "react";
import { Github, Linkedin, Mail, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import heroImage from "@assets/generated_images/Dark_atmospheric_workspace_photo_8909d7e7.png";
import FontSwitcher from "@/components/FontSwitcher";

export default function Home() {
  const handleResumeClick = () => {
    console.log("View Resume clicked");
  };

  const handleSocialClick = (platform: string) => {
    console.log(`${platform} clicked`);
  };

  return (
    <div className="fixed inset-0 grid grid-cols-1 md:grid-cols-2 overflow-hidden">
      {/* Left Column - Fixed Intro */}
      <div className="flex flex-col justify-center items-start px-12 md:px-16 lg:px-24 bg-background">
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

      {/* Right Column - Scrollable Tabs */}
      <div className="relative bg-[#1a1f2e] overflow-hidden">
        <img
          src={heroImage}
          alt="Atmospheric workspace"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1f2e]/60 to-[#1a1f2e]/90" />
        
        <div className="relative h-full overflow-y-auto">
          <Tabs defaultValue="about" className="h-full">
            <div className="sticky top-0 z-10 bg-[#1a1f2e]/95 backdrop-blur-sm border-b border-white/10">
              <TabsList className="w-full justify-start gap-8 bg-transparent border-0 px-8 md:px-12 lg:px-16 pt-8">
                <TabsTrigger 
                  value="about" 
                  className="text-white/60 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none bg-transparent text-2xl md:text-3xl lg:text-4xl font-light pb-4"
                  data-testid="tab-about"
                >
                  About Me
                </TabsTrigger>
                <TabsTrigger 
                  value="career" 
                  className="text-white/60 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none bg-transparent text-2xl md:text-3xl lg:text-4xl font-light pb-4"
                  data-testid="tab-career"
                >
                  Career
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="about" className="px-8 md:px-12 lg:px-16 py-8 mt-0">
              <div className="text-white">
                <Projects />
                <Skills />
                <Contact />
              </div>
            </TabsContent>

            <TabsContent value="career" className="px-8 md:px-12 lg:px-16 py-8 mt-0">
              <div className="text-white">
                <Experience />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
