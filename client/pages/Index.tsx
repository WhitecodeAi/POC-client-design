import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Code2, Zap, Layers, Github, Star, Play } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Index() {
  const [mounted, setMounted] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Instant server start and lightning-fast HMR with Vite's native ESM"
    },
    {
      icon: Code2,
      title: "Modern React",
      description: "Built with React 18, TypeScript, and modern development patterns"
    },
    {
      icon: Layers,
      title: "Production Ready",
      description: "Optimized builds, tree-shaking, and deployment-ready configuration"
    }
  ];

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <Badge variant="secondary" className="px-4 py-2 text-sm font-medium">
                <Star className="w-4 h-4 mr-2 text-yellow-500" />
                React + Vite Powered
              </Badge>
            </div>
            
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 mb-6">
              Build{" "}
              <span className="bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Lightning Fast
              </span>
              <br />
              React Apps
            </h1>
            
            <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-8">
              Experience the future of web development with React 18 and Vite's blazing fast build tools. 
              TypeScript, TailwindCSS, and modern tooling included.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                size="lg"
                className="text-lg px-8 py-4 h-auto"
                onClick={() => navigate("/login")}
              >
                <Play className="w-5 h-5 mr-2" />
                Get Started
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 h-auto">
                <Github className="w-5 h-5 mr-2" />
                View Source
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Everything you need to build modern apps
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            A complete development stack with the best developer experience and performance
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isActive = activeFeature === index;
            
            return (
              <Card 
                key={index}
                className={`transition-all duration-500 hover:shadow-lg ${
                  isActive ? 'shadow-lg scale-105 border-violet-200' : ''
                }`}
              >
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center mb-4 transition-all duration-500 ${
                    isActive ? 'scale-110' : ''
                  }`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Tech Stack Section */}
      <div className="bg-slate-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Powered by Modern Technologies
            </h2>
            <p className="text-xl text-slate-600">
              Built with the most popular and reliable tools in the ecosystem
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { name: "React 18", description: "Latest React with concurrent features" },
              { name: "Vite", description: "Next generation frontend tooling" },
              { name: "TypeScript", description: "Type-safe JavaScript development" },
              { name: "TailwindCSS", description: "Utility-first CSS framework" }
            ].map((tech, index) => (
              <div key={index} className="text-center group">
                <div className="bg-white rounded-xl p-6 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                  <h3 className="font-semibold text-slate-900 mb-2">{tech.name}</h3>
                  <p className="text-sm text-slate-600">{tech.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="bg-gradient-to-r from-violet-600 to-indigo-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            Ready to build something amazing?
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Start developing with the fastest React setup available today
          </p>
          <Button
            size="lg"
            variant="secondary"
            className="text-lg px-8 py-4 h-auto"
            onClick={() => navigate("/login")}
          >
            Start Building Now
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-slate-600">
            <p>Built with ❤️ using React + Vite</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
