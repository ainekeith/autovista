import { Target, Eye, Award, Linkedin, Instagram, Twitter } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import AnimatedBackground from "@/components/AnimatedBackground";

const About = () => {
  const socialLinks = [
    { icon: Linkedin, url: "https://linkedin.com/in/keith-ainebyona", label: "LinkedIn" },
    { icon: Instagram, url: "https://instagram.com/ainebyona_keith", label: "Instagram" },
    { icon: Twitter, url: "https://x.com/AinebyonaKeith", label: "X/Twitter" },
  ];

  const values = [
    {
      icon: Target,
      title: "Mission",
      description: "To empower businesses and individuals with intelligent automation solutions that eliminate repetitive tasks and unlock human potential for innovation and growth.",
    },
    {
      icon: Eye,
      title: "Vision",
      description: "A world where every organization, regardless of size, has access to enterprise-grade automation that drives efficiency, reduces costs, and accelerates success.",
    },
    {
      icon: Award,
      title: "Values",
      description: "Innovation, excellence, and client success. We believe in building lasting partnerships, delivering measurable results, and staying at the forefront of automation technology.",
    },
  ];

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-32 pb-12">
        <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold">
            About <span className="gradient-text">Autovista</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Building the future of intelligent automation, one system at a time
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="container mx-auto px-4 py-12">
        <Card className="border-border/50">
          <CardContent className="pt-8 space-y-6">
            <h2 className="text-3xl font-bold">Our Story</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p>
                Autovista was founded with a simple but powerful belief: <strong className="text-foreground">technology should work for humans, not the other way around</strong>. 
                In a world drowning in repetitive tasks and manual processes, we saw an opportunity to bring enterprise-level automation 
                to businesses of all sizes.
              </p>
              <p>
                What started as a passion for solving complex problems has grown into a full-service automation agency. We combine 
                artificial intelligence, IoT technology, and software engineering to create solutions that don't just automate—they 
                transform how our clients work, think, and grow.
              </p>
              <p>
                Today, we're proud to have helped dozens of businesses reclaim thousands of hours, reduce operational costs, 
                and focus on what they do best: innovation and growth.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Mission, Vision, Values */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <Card
              key={index}
              className="card-hover border-border/50 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="pt-8 space-y-4">
                <div className="w-14 h-14 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <value.icon className="text-primary-foreground" size={28} />
                </div>
                <h3 className="text-2xl font-bold">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Founder Section */}
      <section className="container mx-auto px-4 py-12">
        <Card className="border-border/50 overflow-hidden">
          <CardContent className="p-0">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-96 md:h-full">
                <img 
                  src="/src/assets/founder.jpg" 
                  alt="Keith Ainebyona - Founder" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center space-y-6">
                <div>
                  <h2 className="text-3xl font-bold mb-2">Meet the Founder</h2>
                  <p className="text-xl text-primary font-semibold">Keith Ainebyona</p>
                  <p className="text-muted-foreground">Founder & Chief Automation Officer</p>
                </div>
                <p className="text-muted-foreground">
                  Keith Ainebyona is a visionary technologist with a passion for automation and AI. 
                  He founded Autovista to help businesses unlock their potential through intelligent solutions.
                </p>
                <p className="text-muted-foreground">
                  His expertise spans AI integration, IoT systems, and custom software development. 
                  Keith believes in empowering humans with tools that eliminate mundane tasks.
                </p>
                <div className="flex gap-4 pt-4">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center hover:scale-110 transition-transform"
                      aria-label={link.label}
                    >
                      <link.icon className="text-primary-foreground" size={20} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-primary text-primary-foreground border-none shadow-primary">
          <CardContent className="py-12 px-8 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Automate Your Future?</h2>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Let's discuss how Autovista can transform your business with intelligent automation
            </p>
            <Button asChild size="lg" variant="secondary" className="text-lg px-8">
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default About;
