import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bot, Mail, Video, Image, Search, Code, FileSpreadsheet, Brain, Globe, FileText, Lightbulb, GraduationCap, MessageSquare, Presentation, Calendar, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PromptLibrary = () => {
  const navigate = useNavigate();

  const promptModules = [
    {
      icon: <Mail className="h-5 w-5" />,
      category: "Email",
      title: "Smart Email Reply",
      description: "Draft professional responses with customizable tone",
      tags: ["Communication", "Productivity"]
    },
    {
      icon: <Video className="h-5 w-5" />,
      category: "Meetings",
      title: "Meeting Notes Generator",
      description: "Summarize transcripts into structured documents",
      tags: ["Productivity", "Documentation"]
    },
    {
      icon: <Image className="h-5 w-5" />,
      category: "Images",
      title: "Image-to-Insights",
      description: "Analyze visuals for trends and key information",
      tags: ["Analysis", "Visual"]
    },
    {
      icon: <Search className="h-5 w-5" />,
      category: "Research",
      title: "Research & Citations",
      description: "Summarize topics with reliable sources",
      tags: ["Research", "Academic"]
    },
    {
      icon: <Code className="h-5 w-5" />,
      category: "Code",
      title: "Code Fix & Optimize",
      description: "Debug and improve code quality",
      tags: ["Development", "Debugging"]
    },
    {
      icon: <FileSpreadsheet className="h-5 w-5" />,
      category: "Data",
      title: "Spreadsheet Analysis",
      description: "Visualize and explain datasets",
      tags: ["Analytics", "Data"]
    },
    {
      icon: <Brain className="h-5 w-5" />,
      category: "Memory",
      title: "Context Recall",
      description: "Retrieve and reference past discussions",
      tags: ["Memory", "Context"]
    },
    {
      icon: <Globe className="h-5 w-5" />,
      category: "Translation",
      title: "Quick Translate",
      description: "Natural, localized translations",
      tags: ["Language", "Communication"]
    },
    {
      icon: <FileText className="h-5 w-5" />,
      category: "Content",
      title: "Content Repurpose",
      description: "Convert content to different formats",
      tags: ["Content", "Marketing"]
    },
    {
      icon: <Lightbulb className="h-5 w-5" />,
      category: "Ideas",
      title: "Brainstorm Mode",
      description: "Generate creative ideas and solutions",
      tags: ["Creativity", "Strategy"]
    },
    {
      icon: <GraduationCap className="h-5 w-5" />,
      category: "Learning",
      title: "AI Tutor",
      description: "Explain concepts at multiple difficulty levels",
      tags: ["Education", "Learning"]
    },
    {
      icon: <MessageSquare className="h-5 w-5" />,
      category: "Writing",
      title: "Proof & Summarize",
      description: "Clean text and extract key points",
      tags: ["Writing", "Editing"]
    },
    {
      icon: <Presentation className="h-5 w-5" />,
      category: "Slides",
      title: "Outline to Deck",
      description: "Generate presentation content from outlines",
      tags: ["Presentations", "Content"]
    },
    {
      icon: <Calendar className="h-5 w-5" />,
      category: "Learning",
      title: "Custom Learning Plan",
      description: "4-week roadmap with checkpoints",
      tags: ["Education", "Planning"]
    },
    {
      icon: <Mail className="h-5 w-5" />,
      category: "Inbox",
      title: "Email Digest",
      description: "Summarize multiple emails at once",
      tags: ["Email", "Productivity"]
    },
    {
      icon: <FileText className="h-5 w-5" />,
      category: "Notes",
      title: "Brain Dump Organizer",
      description: "Categorize notes and suggest actions",
      tags: ["Organization", "Productivity"]
    }
  ];

  const categories = [
    { name: "All", count: promptModules.length },
    { name: "Email", count: 3 },
    { name: "Productivity", count: 5 },
    { name: "Development", count: 2 },
    { name: "Content", count: 4 },
    { name: "Learning", count: 3 }
  ];

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Navigation */}
      <nav className="border-b border-border/50 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button 
              variant="ghost" 
              size="icon"
              onClick={() => navigate('/dashboard')}
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-glow">
                <Bot className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                Prompt Library
              </span>
            </div>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">
            24+ Productivity Prompt Modules
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Pre-built AI prompts for email, meetings, code, research, and more. 
            Click any module to create an agent.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {categories.map((category) => (
            <Button
              key={category.name}
              variant={category.name === "All" ? "default" : "outline"}
              className={category.name === "All" ? "bg-gradient-primary shadow-glow" : "border-primary/30 hover:bg-primary/5"}
            >
              {category.name}
              <Badge variant="secondary" className="ml-2">
                {category.count}
              </Badge>
            </Button>
          ))}
        </div>

        {/* Prompt Modules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {promptModules.map((module, index) => (
            <Card 
              key={index}
              className="p-6 hover:shadow-lg transition-all hover:border-primary/50 bg-card/50 backdrop-blur-sm cursor-pointer group"
              onClick={() => navigate('/dashboard')}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="h-10 w-10 rounded-lg bg-gradient-primary flex items-center justify-center text-primary-foreground flex-shrink-0 group-hover:shadow-glow transition-all">
                  {module.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <Badge variant="secondary" className="mb-2 text-xs">
                    {module.category}
                  </Badge>
                  <h3 className="font-semibold mb-2 text-sm">{module.title}</h3>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                {module.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {module.tags.map((tag, tagIndex) => (
                  <Badge 
                    key={tagIndex} 
                    variant="outline" 
                    className="text-xs border-primary/20"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <Card className="mt-12 p-8 bg-gradient-primary text-primary-foreground shadow-glow">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-2">Need a Custom Prompt?</h3>
            <p className="mb-6 opacity-90">
              Create your own AI agent with custom instructions
            </p>
            <Button className="bg-background text-foreground hover:bg-background/90">
              Create Custom Agent
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PromptLibrary;
