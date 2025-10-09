import { useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter, ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Link } from "wouter";

export default function AboutPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    toast({
      title: "Message sent!",
      description: "Thank you for your message. I'll get back to you soon.",
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSocialClick = (platform: string) => {
    console.log(`${platform} clicked`);
  };

  return (
    <div className="min-h-screen bg-[#1a1f2e] text-white">
      <div className="p-8">
        <Link href="/">
          <button className="flex items-center gap-2 text-white/70 hover:text-white mb-8" data-testid="button-back">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </button>
        </Link>
      </div>

      <div className="space-y-0">
        <div className="min-h-[40vh] bg-[#4B5D7B] p-12 flex flex-col justify-center">
          <h3 className="text-3xl font-light mb-6 text-white">Contact Information</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-white/80" />
              <span className="text-white/70 text-lg" data-testid="text-email">
                hello@portfolio.dev
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-white/80" />
              <span className="text-white/70 text-lg" data-testid="text-phone">
                +1 (555) 123-4567
              </span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-white/80" />
              <span className="text-white/70 text-lg" data-testid="text-location">
                San Francisco, CA
              </span>
            </div>
          </div>
        </div>

        <div className="min-h-[40vh] bg-[#2D8B8B] p-12 flex flex-col justify-center">
          <h3 className="text-3xl font-light mb-6 text-white">Follow Me</h3>
          <div className="flex gap-4">
            <button
              onClick={() => handleSocialClick("GitHub")}
              className="p-4 bg-white/20 hover:bg-white/30 transition-colors rounded-md"
              data-testid="button-social-github"
              aria-label="GitHub"
            >
              <Github className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={() => handleSocialClick("LinkedIn")}
              className="p-4 bg-white/20 hover:bg-white/30 transition-colors rounded-md"
              data-testid="button-social-linkedin"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-6 h-6 text-white" />
            </button>
            <button
              onClick={() => handleSocialClick("Twitter")}
              className="p-4 bg-white/20 hover:bg-white/30 transition-colors rounded-md"
              data-testid="button-social-twitter"
              aria-label="Twitter"
            >
              <Twitter className="w-6 h-6 text-white" />
            </button>
          </div>
        </div>

        <div className="min-h-[60vh] bg-[#A45A7B] p-12 flex flex-col justify-center">
          <h3 className="text-3xl font-light mb-8 text-white">Get In Touch</h3>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="px-4 py-3 bg-white/20 border border-white/30 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-white/50"
                data-testid="input-name"
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="px-4 py-3 bg-white/20 border border-white/30 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-white/50"
                data-testid="input-email"
              />
            </div>

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-white/50"
              data-testid="input-subject"
            />

            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              rows={6}
              required
              className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-white/50 resize-none"
              data-testid="textarea-message"
            />

            <button
              type="submit"
              className="px-8 py-3 bg-white/30 hover:bg-white/40 transition-colors rounded-md text-white font-medium"
              data-testid="button-send-message"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
