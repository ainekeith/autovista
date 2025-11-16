import { Link } from "react-router-dom";
import { Linkedin, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Linkedin, url: "https://linkedin.com/in/keith-ainebyona", label: "LinkedIn" },
    { icon: Instagram, url: "https://instagram.com/ainebyona_keith", label: "Instagram" },
    { icon: Twitter, url: "https://x.com/AinebyonaKeith", label: "X/Twitter" },
  ];

  const quickLinks = [
    { name: "Services", path: "/services" },
    { name: "Projects", path: "/projects" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 group">
              <img src={logo} alt="Autovista Agency" className="h-10 w-auto transition-transform group-hover:scale-105" />
            </Link>
            <p className="text-primary-foreground/80 text-sm">
              Automating the Future, One Smart System at a Time
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-primary-foreground/10 hover:bg-accent rounded-lg flex items-center justify-center transition-all hover:scale-110"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4 text-lg">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold mb-4 text-lg">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <Mail size={16} className="mt-1 flex-shrink-0" />
                <a
                  href="mailto:keithainebyona14@gmail.com"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  keithainebyona14@gmail.com
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <Phone size={16} className="mt-1 flex-shrink-0" />
                <a
                  href="tel:+256780116246"
                  className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  +256 780 116 246
                </a>
              </li>
              <li className="flex items-start space-x-2">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span className="text-primary-foreground/80">Soroti, Uganda</span>
              </li>
            </ul>
          </div>

          {/* Newsletter/CTA */}
          <div>
            <h3 className="font-bold mb-4 text-lg">Get Started</h3>
            <p className="text-primary-foreground/80 text-sm mb-4">
              Ready to automate your business? Let's talk.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-accent text-accent-foreground px-6 py-2 rounded-lg font-semibold hover:shadow-accent transition-all text-sm"
            >
              Get Free Audit
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © {currentYear} Autovista. All rights reserved. Built with innovation and intelligence.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
