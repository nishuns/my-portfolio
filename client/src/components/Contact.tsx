import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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
    // TODO: Add actual form submission logic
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
    // TODO: Add actual social media links
  };

  return (
    <section className="py-24 px-8 md:px-16 lg:px-24 bg-card" id="contact">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Get In Touch
        </h2>
        <p className="text-lg text-muted-foreground mb-12">
          Let's discuss your next project or opportunity
        </p>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Contact Form */}
          <div className="md:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    data-testid="input-name"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    data-testid="input-email"
                  />
                </div>
              </div>

              <div>
                <Input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  data-testid="input-subject"
                />
              </div>

              <div>
                <Textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  required
                  data-testid="textarea-message"
                />
              </div>

              <Button type="submit" size="lg" data-testid="button-send-message">
                Send Message
              </Button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-2 space-y-6">
            <Card className="hover-elevate">
              <CardHeader>
                <h3 className="text-xl font-semibold text-foreground">
                  Contact Information
                </h3>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground" data-testid="text-email">
                    hello@portfolio.dev
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground" data-testid="text-phone">
                    +1 (555) 123-4567
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span className="text-muted-foreground" data-testid="text-location">
                    San Francisco, CA
                  </span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <h3 className="text-xl font-semibold text-foreground">
                  Follow Me
                </h3>
              </CardHeader>
              <CardContent>
                <div className="flex gap-4">
                  <button
                    onClick={() => handleSocialClick("GitHub")}
                    className="hover-elevate active-elevate-2 p-3 rounded-md"
                    data-testid="button-social-github"
                    aria-label="GitHub"
                  >
                    <Github className="w-6 h-6 text-foreground" />
                  </button>
                  <button
                    onClick={() => handleSocialClick("LinkedIn")}
                    className="hover-elevate active-elevate-2 p-3 rounded-md"
                    data-testid="button-social-linkedin"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-6 h-6 text-foreground" />
                  </button>
                  <button
                    onClick={() => handleSocialClick("Twitter")}
                    className="hover-elevate active-elevate-2 p-3 rounded-md"
                    data-testid="button-social-twitter"
                    aria-label="Twitter"
                  >
                    <Twitter className="w-6 h-6 text-foreground" />
                  </button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
