import { Bot, Twitter, Github, Linkedin, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const Footer = () => {
  const navigate = useNavigate();

  const footerSections = [
    {
      title: "Product",
      links: [
        { label: "Features", onClick: () => navigate('/') },
        { label: "Dashboard", onClick: () => navigate('/dashboard') },
        { label: "Prompt Library", onClick: () => navigate('/prompt-library') },
        { label: "Chat Interface", onClick: () => navigate('/chat') },
      ]
    },
    {
      title: "Company",
      links: [
        { label: "About Us", onClick: () => {} },
        { label: "Blog", onClick: () => {} },
        { label: "Careers", onClick: () => {} },
        { label: "Contact", onClick: () => {} },
      ]
    },
    {
      title: "Resources",
      links: [
        { label: "Documentation", onClick: () => {} },
        { label: "API Reference", onClick: () => {} },
        { label: "Community", onClick: () => {} },
        { label: "Support", onClick: () => {} },
      ]
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", onClick: () => {} },
        { label: "Terms of Service", onClick: () => {} },
        { label: "Cookie Policy", onClick: () => {} },
        { label: "Security", onClick: () => {} },
      ]
    }
  ];

  const socialLinks = [
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Github, label: "GitHub", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Mail, label: "Email", href: "mailto:contact@example.com" },
  ];

  return (
    <footer className="border-t border-border/50 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Bot className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg">AI Agent Builder</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-xs">
              Build intelligent AI agents powered by Gemini 2.5. Automate tasks, accelerate productivity, and transform your workflow.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="h-9 w-9 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-colors"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section) => (
            <div key={section.title} className="space-y-3">
              <h3 className="font-semibold text-sm text-foreground">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={link.onClick}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © 2025 AI Agent Builder. Powered by Lovable. All rights reserved.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <button className="hover:text-foreground transition-colors">
                Status
              </button>
              <span>•</span>
              <button className="hover:text-foreground transition-colors">
                Changelog
              </button>
              <span>•</span>
              <button className="hover:text-foreground transition-colors">
                Pricing
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
