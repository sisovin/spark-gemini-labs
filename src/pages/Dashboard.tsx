import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Bot, Plus, MessageSquare, Settings, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const agents = [
    {
      id: 1,
      name: "Email Assistant",
      type: "Email Automation",
      status: "active",
      tokensUsed: "2.4K",
      lastUsed: "2 hours ago"
    },
    {
      id: 2,
      name: "Code Helper",
      type: "Development",
      status: "active",
      tokensUsed: "5.1K",
      lastUsed: "1 day ago"
    },
    {
      id: 3,
      name: "Meeting Notes",
      type: "Productivity",
      status: "active",
      tokensUsed: "1.8K",
      lastUsed: "3 hours ago"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Navigation */}
      <nav className="border-b border-border/50 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <div className="h-10 w-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
              <Bot className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              AI Agent Builder
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button className="bg-gradient-primary hover:shadow-glow transition-all">
              <Plus className="h-4 w-4 mr-2" />
              New Agent
            </Button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-card/50 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Agents</p>
                <p className="text-3xl font-bold mt-1">3</p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-gradient-primary flex items-center justify-center">
                <Bot className="h-6 w-6 text-primary-foreground" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Conversations</p>
                <p className="text-3xl font-bold mt-1">127</p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-gradient-accent flex items-center justify-center">
                <MessageSquare className="h-6 w-6 text-accent-foreground" />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-card/50 backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Tokens Used</p>
                <p className="text-3xl font-bold mt-1">9.3K</p>
              </div>
              <div className="h-12 w-12 rounded-lg bg-primary/20 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-primary" />
              </div>
            </div>
          </Card>
        </div>

        {/* Agents List */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">Your Agents</h2>
            <Button 
              variant="outline" 
              className="border-primary/30 hover:bg-primary/5"
              onClick={() => navigate('/prompts')}
            >
              Browse Prompt Library
            </Button>
          </div>

          <div className="grid gap-4">
            {agents.map((agent) => (
              <Card 
                key={agent.id}
                className="p-6 hover:shadow-lg transition-all hover:border-primary/50 bg-card/50 backdrop-blur-sm cursor-pointer"
                onClick={() => navigate(`/chat/${agent.id}`)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg bg-gradient-primary flex items-center justify-center">
                      <Bot className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{agent.name}</h3>
                      <p className="text-sm text-muted-foreground">{agent.type}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Tokens Used</p>
                      <p className="text-lg font-semibold">{agent.tokensUsed}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Last Used</p>
                      <p className="text-lg font-semibold">{agent.lastUsed}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                      <span className="text-sm text-accent">Active</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <Card className="p-8 bg-gradient-primary text-primary-foreground shadow-glow">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-2">Create Your First Custom Agent</h3>
            <p className="mb-6 opacity-90">
              Choose from 24+ productivity prompts or create your own
            </p>
            <Button 
              className="bg-background text-foreground hover:bg-background/90"
              onClick={() => navigate('/prompts')}
            >
              <Plus className="h-4 w-4 mr-2" />
              Get Started
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
