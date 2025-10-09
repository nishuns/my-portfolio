import { useState } from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Twitter } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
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
    <div className="space-y-8">
      <h2 className="text-4xl font-light mb-8">About Me</h2>

      <div className="bg-indigo-500/10 p-8">
        <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Mail className="w-5 h-5 text-white/80" />
            <span className="text-white/70" data-testid="text-email">
              hello@portfolio.dev
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-white/80" />
            <span className="text-white/70" data-testid="text-phone">
              +1 (555) 123-4567
            </span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-white/80" />
            <span className="text-white/70" data-testid="text-location">
              San Francisco, CA
            </span>
          </div>
        </div>
      </div>

      <div className="bg-teal-500/10 p-8">
        <h3 className="text-2xl font-semibold mb-4">Follow Me</h3>
        <div className="flex gap-4">
          <button
            onClick={() => handleSocialClick("GitHub")}
            className="p-3 bg-white/10 hover:bg-white/20 transition-colors rounded-md"
            data-testid="button-social-github"
            aria-label="GitHub"
          >
            <Github className="w-6 h-6" />
          </button>
          <button
            onClick={() => handleSocialClick("LinkedIn")}
            className="p-3 bg-white/10 hover:bg-white/20 transition-colors rounded-md"
            data-testid="button-social-linkedin"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-6 h-6" />
          </button>
          <button
            onClick={() => handleSocialClick("Twitter")}
            className="p-3 bg-white/10 hover:bg-white/20 transition-colors rounded-md"
            data-testid="button-social-twitter"
            aria-label="Twitter"
          >
            <Twitter className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="bg-rose-500/10 p-8">
        <h3 className="text-2xl font-semibold mb-6">Get In Touch</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              className="px-4 py-3 bg-white/10 border border-white/20 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-white/40"
              data-testid="input-name"
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              className="px-4 py-3 bg-white/10 border border-white/20 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-white/40"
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
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-white/40"
            data-testid="input-subject"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows={6}
            required
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-md text-white placeholder:text-white/50 focus:outline-none focus:border-white/40"
            data-testid="textarea-message"
          />

          <button
            type="submit"
            className="px-6 py-3 bg-white/20 hover:bg-white/30 transition-colors rounded-md"
            data-testid="button-send-message"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
