import { Link } from "react-router-dom";
import { ArrowRight, Zap, Bot, Workflow, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import AnimatedBackground from "@/components/AnimatedBackground";
import { useTheme } from "@/contexts/ThemeContext";
import logoWatermark from "@/assets/logo-watermark.png";

const Home = () => {
  const { theme } = useTheme();

  const stats = [
    { number: "50+", label: "Projects Delivered" },
    { number: "1000+", label: "Hours Automated" },
    { number: "30+", label: "Happy Clients" },
    { number: "99%", label: "Client Satisfaction" },
  ];

  const services = [
    {
      icon: Bot,
      title: "AI Automation",
      description: "Intelligent systems that learn and adapt to your business needs",
    },
    {
      icon: Workflow,
      title: "Smart Systems",
      description: "End-to-end automation solutions that transform operations",
    },
    {
      icon: Zap,
      title: "IoT Integration",
      description: "Connect and control devices for seamless workflows",
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      description: "Turn raw data into actionable business insights",
    },
  ];

  return (
    <div className="min-h-screen relative">
      <AnimatedBackground />
      
      {/* Dark Mode Watermark Logo */}
      {theme === "dark" && (
        <div 
          className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center"
          style={{
            backgroundImage: `url(${logoWatermark})`,
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "60%",
            opacity: 0.03,
          }}
        />
      )}

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="container mx-auto px-4 pt-32 pb-20">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Automating the Future,{" "}
              <span className="gradient-text">One Smart System</span> at a Time
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We build AI-powered, life-simplifying solutions that transform how businesses and individuals work. Let's automate the boring, so you can innovate the future.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button asChild size="lg" className="bg-gradient-primary hover:shadow-primary text-lg px-8">
                <Link to="/contact">
                  Get a Free Automation Audit <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="text-lg px-8">
                <Link to="/projects">View Our Work</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center space-y-2 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-4xl md:text-5xl font-bold gradient-text">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Services Preview */}
        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">
              What We <span className="gradient-text">Do</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Cutting-edge automation solutions tailored to your needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Card
                key={index}
                className="card-hover border-border/50"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="pt-6 space-y-4">
                  <div className="w-14 h-14 bg-gradient-primary rounded-lg flex items-center justify-center">
                    <service.icon className="text-primary-foreground" size={28} />
                  </div>
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link to="/services">
                Explore All Services <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-20">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-12 text-center space-y-6">
              <h2 className="text-3xl md:text-5xl font-bold">
                Ready to Transform Your Business?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Get a free consultation and discover how automation can save you time and money
              </p>
              <Button asChild size="lg" className="bg-gradient-primary hover:shadow-primary text-lg px-8">
                <Link to="/contact">
                  Get Free Audit <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Home;
