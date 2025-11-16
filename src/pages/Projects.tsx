import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import { supabase } from "@/integrations/supabase/client";

interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  image_url: string;
  technologies: string[];
  impact: string;
}

const Projects = () => {
  const [filter, setFilter] = useState("all");
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const fallbackProjects = [
    {
      id: "1",
      title: "Smart Inventory Management",
      category: "AI Automation",
      description: "AI-powered inventory tracking system that predicts stock needs and automates reordering",
      impact: "Reduced inventory costs by 35% and eliminated stockouts",
      technologies: ["Python", "TensorFlow", "React", "PostgreSQL"],
      image_url: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=600&fit=crop",
    },
    {
      id: "2",
      title: "IoT Climate Control",
      category: "IoT",
      description: "Smart building automation system with real-time climate monitoring and control",
      impact: "30% reduction in energy costs and improved comfort levels",
      technologies: ["Arduino", "MQTT", "Node.js", "React Native"],
      image_url: "https://images.unsplash.com/photo-1558002038-1055907df827?w=800&h=600&fit=crop",
    },
    {
      id: "3",
      title: "Customer Support Bot",
      category: "AI Automation",
      description: "Intelligent chatbot that handles 80% of customer inquiries automatically",
      impact: "Response time reduced from hours to seconds",
      technologies: ["NLP", "Python", "FastAPI", "Vue.js"],
      image_url: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?w=800&h=600&fit=crop",
    },
    {
      id: "4",
      title: "Fleet Management Platform",
      category: "Web Apps",
      description: "Real-time vehicle tracking and maintenance scheduling system",
      impact: "20% improvement in fleet efficiency and reduced downtime",
      technologies: ["React", "Node.js", "MongoDB", "Google Maps API"],
      image_url: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=600&fit=crop",
    },
    {
      id: "5",
      title: "Agricultural Monitoring",
      category: "IoT",
      description: "IoT sensors network for soil moisture, temperature, and automated irrigation",
      impact: "40% water savings and 25% yield increase",
      technologies: ["Raspberry Pi", "LoRaWAN", "Python", "React"],
      image_url: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&h=600&fit=crop",
    },
    {
      id: "6",
      title: "Mobile CRM Solution",
      category: "Mobile",
      description: "Field sales app with offline capabilities and automated reporting",
      impact: "50% faster sales cycle and improved data accuracy",
      technologies: ["React Native", "Redux", "Node.js", "MySQL"],
      image_url: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
    },
  ];

  const displayProjects = projects.length > 0 ? projects : fallbackProjects;
  const categories = ["all", ...Array.from(new Set(displayProjects.map(p => p.category)))];

  const filteredProjects = filter === "all" 
    ? displayProjects 
    : displayProjects.filter(p => p.category === filter);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <AnimatedBackground />
        <p className="text-muted-foreground">Loading projects...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <AnimatedBackground />
      
      {/* Hero Section */}
      <section className="container mx-auto px-4 pt-32 pb-12">
        <div className="max-w-4xl mx-auto text-center space-y-6 animate-fade-in">
          <h1 className="text-4xl md:text-6xl font-bold">
            Our <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Real solutions delivering measurable impact for businesses and individuals
          </p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="container mx-auto px-4 pb-8">
        <div className="flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <Button
              key={category}
              variant={filter === category ? "default" : "outline"}
              onClick={() => setFilter(category)}
              className={filter === category ? "bg-gradient-primary" : ""}
            >
              {category === "all" ? "All Projects" : category}
            </Button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="overflow-hidden group card-hover">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-primary/90 text-primary-foreground">
                    {project.category}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6 space-y-4">
                <h3 className="text-2xl font-bold">{project.title}</h3>
                <p className="text-muted-foreground">{project.description}</p>
                
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-semibold mb-2">Impact:</p>
                    <p className="text-sm text-muted-foreground">{project.impact}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm font-semibold mb-2">Technologies:</p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, idx) => (
                        <Badge key={idx} variant="secondary">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <Button variant="outline" className="w-full group">
                  View Details
                  <ExternalLink className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;
