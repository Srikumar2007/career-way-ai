import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ArrowRight, 
  FileUser, 
  BookOpen, 
  MessageCircle, 
  ClipboardCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Star,
  CheckCircle
} from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: FileUser,
      title: "AI Resume Builder",
      description: "Create professional resumes with AI-powered optimization and industry-specific templates.",
      href: "/resume",
      color: "text-primary"
    },
    {
      icon: BookOpen,
      title: "Course Recommendations",
      description: "Get personalized course suggestions based on your career goals and skill level.",
      href: "/courses",
      color: "text-accent"
    },
    {
      icon: MessageCircle,
      title: "AI Career Chat",
      description: "Chat with our AI advisor for instant career guidance and personalized advice.",
      href: "/chat",
      color: "text-career-success"
    },
    {
      icon: ClipboardCheck,
      title: "Skills Assessment",
      description: "Take comprehensive tests to understand your strengths and areas for improvement.",
      href: "/assessment",
      color: "text-career-warning"
    }
  ];

  const stats = [
    { label: "Career Paths Discovered", value: "10K+" },
    { label: "Resumes Created", value: "25K+" },
    { label: "Success Stories", value: "5K+" },
    { label: "AI Recommendations", value: "100K+" }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Software Developer",
      content: "Career Way helped me transition from marketing to tech. The AI recommendations were spot-on!",
      rating: 5
    },
    {
      name: "Michael Chen", 
      role: "Data Scientist",
      content: "The skills assessment revealed gaps I didn't know I had. Now I'm on track for promotion.",
      rating: 5
    },
    {
      name: "Emily Rodriguez",
      role: "UX Designer", 
      content: "Best career platform I've used. The AI chat feels like having a personal career coach.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-hero py-20 px-4 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <Badge className="mb-6 bg-white/20 text-white hover:bg-white/30">
            <Sparkles className="h-3 w-3 mr-1" />
            AI-Powered Career Guidance
          </Badge>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Your AI-Powered
            <br />
            <span className="text-primary-glow">Career Companion</span>
          </h1>
          
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Discover your ideal career path, build professional resumes, and get personalized learning recommendations with the power of artificial intelligence.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/assessment">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 hover:shadow-glow transition-all">
                <Target className="h-5 w-5 mr-2" />
                Start Career Assessment
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
            <Link to="/resume">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary transition-all">
                <FileUser className="h-5 w-5 mr-2" />
                Build Resume
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-br from-muted/30 to-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Everything You Need for 
              <span className="bg-gradient-primary bg-clip-text text-transparent"> Career Success</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools and AI-powered insights to guide your professional journey
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Link key={index} to={feature.href} className="group">
                <Card className="shadow-card hover:shadow-hover transition-all bg-gradient-card border-0 h-full group-hover:scale-105">
                  <CardHeader>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
                        <feature.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">
                          {feature.title}
                        </CardTitle>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      {feature.description}
                    </p>
                    <div className="flex items-center text-primary font-medium">
                      Get Started <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-xl text-muted-foreground">
              See how Career Way has transformed careers
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-card bg-gradient-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">
                    "{testimonial.content}"
                  </p>
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Transform Your Career?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Join thousands of professionals who have discovered their dream careers with AI guidance
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/assessment">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 hover:shadow-glow transition-all">
                <CheckCircle className="h-5 w-5 mr-2" />
                Start Your Journey
              </Button>
            </Link>
            <Link to="/chat">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary transition-all">
                <MessageCircle className="h-5 w-5 mr-2" />
                Chat with AI Advisor
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
