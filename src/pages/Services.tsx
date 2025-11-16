import { Bot, Workflow, Zap, Code, Database, Cloud, Smartphone, Lock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import AnimatedBackground from "@/components/AnimatedBackground";

const Services = () => {
  const services = [
    {
      icon: Bot,
      title: "AI Automation",
      description: "Leverage cutting-edge artificial intelligence to automate repetitive tasks, make intelligent decisions, and optimize workflows. From chatbots to predictive analytics.",
      features: ["Machine Learning Integration", "Natural Language Processing", "Predictive Analytics", "AI-Powered Decision Making"],
    },
    {
      icon: Workflow,
      title: "Smart System Design",
      description: "Custom-built automation systems that integrate seamlessly with your existing infrastructure. We design, implement, and maintain intelligent workflows.",
      features: ["Process Automation", "Workflow Optimization", "System Integration", "Custom Solutions"],
    },
    {
      icon: Zap,
      title: "IoT Integration",
      description: "Connect and control devices across your ecosystem. Build smart environments that respond to real-time data and automate physical processes.",
      features: ["Device Management", "Real-time Monitoring", "Smart Controls", "Data Collection"],
    },
    {
      icon: Code,
      title: "Software Engineering",
      description: "Full-stack development services for web and mobile applications. We build scalable, maintainable solutions using modern technologies.",
      features: ["Web Applications", "API Development", "Cloud Solutions", "Mobile Apps"],
    },
    {
      icon: Database,
      title: "Data Engineering",
      description: "Transform raw data into valuable insights. We design data pipelines, warehouses, and analytics platforms that power informed decisions.",
      features: ["ETL Pipelines", "Data Warehousing", "Business Intelligence", "Analytics Dashboards"],
    },
    {
      icon: Cloud,
      title: "Cloud Architecture",
      description: "Design and implement scalable cloud infrastructure on AWS, Azure, or GCP. Optimize costs while ensuring reliability and performance.",
      features: ["Infrastructure as Code", "CI/CD Pipelines", "Scalability Design", "Cost Optimization"],
    },
    {
      icon: Smartphone,
      title: "Mobile Solutions",
      description: "Native and cross-platform mobile applications that deliver exceptional user experiences on iOS and Android devices.",
      features: ["iOS & Android Apps", "React Native", "Progressive Web Apps", "App Maintenance"],
    },
    {
      icon: Lock,
      title: "Security & Compliance",
      description: "Implement robust security measures and ensure compliance with industry standards. Protect your data and systems from threats.",
      features: ["Security Audits", "Compliance Implementation", "Data Protection", "Access Control"],
    },
  ];

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-32 pb-12">
        <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold">
            Our <span className="gradient-text">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive automation and smart-system solutions that transform how you work
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="card-hover border-border/50 animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <CardContent className="pt-8 space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-14 h-14 bg-gradient-primary rounded-lg flex items-center justify-center flex-shrink-0">
                    <service.icon className="text-primary-foreground" size={28} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm uppercase tracking-wide text-muted-foreground">Key Features</h4>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="bg-gradient-primary text-primary-foreground border-none shadow-primary">
          <CardContent className="py-12 px-8 text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Need a Custom Solution?</h2>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Every business is unique. Let's discuss how we can build the perfect automation solution for your specific needs.
            </p>
            <Button asChild size="lg" variant="secondary" className="text-lg px-8">
              <Link to="/contact">Start Your Project</Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Services;
