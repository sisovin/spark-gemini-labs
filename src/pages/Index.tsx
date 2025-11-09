import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sparkles, Zap, Brain, MessageSquare, BarChart3, Bot } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Brain className="h-8 w-8" />,
      title: "Intelligent Agents",
      description: "Create AI agents powered by Gemini 2.5 for any task"
    },
    {
      icon: <MessageSquare className="h-8 w-8" />,
      title: "Real-time Streaming",
      description: "Get instant responses with streaming conversation support"
    },
    {
      icon: <Sparkles className="h-8 w-8" />,
      title: "24+ Productivity Prompts",
      description: "Pre-built modules for email, meetings, code, and more"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Instant Automation",
      description: "Automate tasks and accelerate team onboarding"
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Token Tracking",
      description: "Monitor usage and optimize your AI operations"
    },
    {
      icon: <Bot className="h-8 w-8" />,
      title: "Custom Templates",
      description: "Choose from tutor, assistant, analyst, and more"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">Powered by Gemini 2.5</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Build Intelligent
            <span className="block bg-gradient-primary bg-clip-text text-transparent mt-2">
              AI Agents in Minutes
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Create, manage, and deploy AI agents with real-time streaming, embedded productivity prompts, 
            and enterprise-grade security. Perfect for teams and individuals.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button 
              size="lg" 
              className="bg-gradient-primary hover:shadow-glow transition-all text-lg px-8"
              onClick={() => navigate('/dashboard')}
            >
              <Sparkles className="mr-2 h-5 w-5" />
              Get Started Free
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-lg px-8 border-primary/30 hover:bg-primary/5"
            >
              <MessageSquare className="mr-2 h-5 w-5" />
              View Demo
            </Button>
          </div>

          <div className="pt-8 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span>Free tier available</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="container mx-auto px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need to Build AI Agents
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Powerful features to create, customize, and scale your AI workforce
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-lg transition-all hover:border-primary/50 bg-card/50 backdrop-blur-sm"
            >
              <div className="h-12 w-12 rounded-lg bg-gradient-primary flex items-center justify-center text-primary-foreground mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="max-w-4xl mx-auto p-12 bg-gradient-primary text-primary-foreground text-center shadow-glow">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Workflow?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Join teams using AI Agent Builder to automate tasks and accelerate productivity
          </p>
          <Button 
            size="lg" 
            className="bg-background text-foreground hover:bg-background/90 text-lg px-8"
            onClick={() => navigate('/dashboard')}
          >
            Start Building Now
          </Button>
        </Card>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
