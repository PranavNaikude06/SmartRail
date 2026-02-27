import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Users, Map, Brain, AlertTriangle, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Demo = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="outline" 
            onClick={() => navigate("/")}
            className="control-button"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          <h1 className="text-4xl font-bold text-primary">RAILOPTICS Demo Flow</h1>
        </div>

        {/* Flowchart */}
        <Card className="railway-control-panel p-8 mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-center">How RAILOPTICS Works</h2>
          
          <div className="relative">
            {/* SVG Flowchart */}
            <svg viewBox="0 0 1200 800" className="w-full h-auto">
              {/* Definitions for gradients and patterns */}
              <defs>
                <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(var(--primary))" />
                  <stop offset="100%" stopColor="hsl(var(--accent))" />
                </linearGradient>
                <linearGradient id="warningGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="hsl(var(--warning))" />
                  <stop offset="100%" stopColor="hsl(var(--warning)/0.7)" />
                </linearGradient>
              </defs>

              {/* Flow connections */}
              <path d="M 200 100 L 200 150 L 300 150" stroke="hsl(var(--primary))" strokeWidth="3" fill="none" markerEnd="url(#arrowhead)" />
              <path d="M 500 150 L 600 150" stroke="hsl(var(--primary))" strokeWidth="3" fill="none" markerEnd="url(#arrowhead)" />
              <path d="M 800 150 L 900 150" stroke="hsl(var(--primary))" strokeWidth="3" fill="none" markerEnd="url(#arrowhead)" />
              
              <path d="M 200 250 L 200 300 L 300 300" stroke="hsl(var(--accent))" strokeWidth="3" fill="none" markerEnd="url(#arrowhead)" />
              <path d="M 500 300 L 600 300" stroke="hsl(var(--accent))" strokeWidth="3" fill="none" markerEnd="url(#arrowhead)" />
              
              <path d="M 200 400 L 200 450 L 300 450" stroke="hsl(var(--warning))" strokeWidth="3" fill="none" markerEnd="url(#arrowhead)" />
              <path d="M 500 450 L 600 450" stroke="hsl(var(--warning))" strokeWidth="3" fill="none" markerEnd="url(#arrowhead)" />

              {/* Arrow markers */}
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--primary))" />
                </marker>
              </defs>

              {/* Start Node */}
              <circle cx="200" cy="100" r="40" fill="url(#primaryGrad)" />
              <text x="200" y="100" textAnchor="middle" dominantBaseline="middle" fill="white" fontSize="12" fontWeight="bold">START</text>

              {/* Authentication Flow */}
              <rect x="300" y="120" width="200" height="60" rx="10" fill="hsl(var(--card))" stroke="url(#primaryGrad)" strokeWidth="2" />
              <text x="400" y="140" textAnchor="middle" fontSize="14" fontWeight="bold" fill="hsl(var(--foreground))">Controller Login</text>
              <text x="400" y="160" textAnchor="middle" fontSize="12" fill="hsl(var(--muted-foreground))">IRCTC Authentication</text>

              {/* Main Dashboard */}
              <rect x="600" y="120" width="200" height="60" rx="10" fill="hsl(var(--card))" stroke="url(#primaryGrad)" strokeWidth="2" />
              <text x="700" y="140" textAnchor="middle" fontSize="14" fontWeight="bold" fill="hsl(var(--foreground))">Main Dashboard</text>
              <text x="700" y="160" textAnchor="middle" fontSize="12" fill="hsl(var(--muted-foreground))">Control Center</text>

              {/* Live Train Map */}
              <rect x="300" y="270" width="200" height="60" rx="10" fill="hsl(var(--card))" stroke="hsl(var(--accent))" strokeWidth="2" />
              <text x="400" y="290" textAnchor="middle" fontSize="14" fontWeight="bold" fill="hsl(var(--foreground))">Live Train Map</text>
              <text x="400" y="310" textAnchor="middle" fontSize="12" fill="hsl(var(--muted-foreground))">Real-time Tracking</text>

              {/* AI Suggestions */}
              <rect x="600" y="270" width="200" height="60" rx="10" fill="hsl(var(--card))" stroke="hsl(var(--accent))" strokeWidth="2" />
              <text x="700" y="290" textAnchor="middle" fontSize="14" fontWeight="bold" fill="hsl(var(--foreground))">AI Suggestions</text>
              <text x="700" y="310" textAnchor="middle" fontSize="12" fill="hsl(var(--muted-foreground))">Smart Recommendations</text>

              {/* Emergency Management */}
              <rect x="300" y="420" width="200" height="60" rx="10" fill="hsl(var(--card))" stroke="url(#warningGrad)" strokeWidth="2" />
              <text x="400" y="440" textAnchor="middle" fontSize="14" fontWeight="bold" fill="hsl(var(--foreground))">Emergency Mode</text>
              <text x="400" y="460" textAnchor="middle" fontSize="12" fill="hsl(var(--muted-foreground))">Incident Response</text>

              {/* Weather Integration */}
              <rect x="600" y="420" width="200" height="60" rx="10" fill="hsl(var(--card))" stroke="url(#warningGrad)" strokeWidth="2" />
              <text x="700" y="440" textAnchor="middle" fontSize="14" fontWeight="bold" fill="hsl(var(--foreground))">Weather AI</text>
              <text x="700" y="460" textAnchor="middle" fontSize="12" fill="hsl(var(--muted-foreground))">Real-time Updates</text>

              {/* Decision Node */}
              <rect x="900" y="120" width="200" height="60" rx="10" fill="hsl(var(--card))" stroke="hsl(var(--success))" strokeWidth="2" />
              <text x="1000" y="140" textAnchor="middle" fontSize="14" fontWeight="bold" fill="hsl(var(--foreground))">Controller Decision</text>
              <text x="1000" y="160" textAnchor="middle" fontSize="12" fill="hsl(var(--muted-foreground))">Confirm/Override</text>

              {/* Side labels */}
              <text x="50" y="150" fontSize="16" fontWeight="bold" fill="hsl(var(--primary))">Normal Flow</text>
              <text x="50" y="300" fontSize="16" fontWeight="bold" fill="hsl(var(--accent))">Monitoring</text>
              <text x="50" y="450" fontSize="16" fontWeight="bold" fill="hsl(var(--warning))">Emergency</text>
            </svg>
          </div>
        </Card>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="railway-control-panel p-6 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <Users className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold">Step 1: Authentication</h3>
            </div>
            <p className="text-muted-foreground">
              IRCTC controllers log in with secure credentials to access the control system.
            </p>
          </Card>

          <Card className="railway-control-panel p-6 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center">
                <Map className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold">Step 2: Live Monitoring</h3>
            </div>
            <p className="text-muted-foreground">
              Real-time train tracking with interactive maps showing current positions and delays.
            </p>
          </Card>

          <Card className="railway-control-panel p-6 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-warning/20 rounded-full flex items-center justify-center">
                <Brain className="h-6 w-6 text-warning" />
              </div>
              <h3 className="text-lg font-semibold">Step 3: AI Assistance</h3>
            </div>
            <p className="text-muted-foreground">
              AI provides intelligent suggestions for delay management and route optimization.
            </p>
          </Card>

          <Card className="railway-control-panel p-6 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-destructive/20 rounded-full flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold">Step 4: Emergency Response</h3>
            </div>
            <p className="text-muted-foreground">
              Immediate handling of accidents, track failures, and emergency rescheduling.
            </p>
          </Card>

          <Card className="railway-control-panel p-6 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-info/20 rounded-full flex items-center justify-center">
                <Settings className="h-6 w-6 text-info" />
              </div>
              <h3 className="text-lg font-semibold">Step 5: Decision Making</h3>
            </div>
            <p className="text-muted-foreground">
              Controllers review AI suggestions and make final decisions with confirm/override options.
            </p>
          </Card>

          <Card className="railway-control-panel p-6 hover:shadow-lg transition-all duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center">
                <Map className="h-6 w-6 text-success" />
              </div>
              <h3 className="text-lg font-semibold">Continuous Operation</h3>
            </div>
            <p className="text-muted-foreground">
              24/7 monitoring with weather integration and automated priority management.
            </p>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Button 
            size="lg" 
            className="control-button bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg"
            onClick={() => navigate("/auth")}
          >
            Start Using RAILOPTICS
            <ArrowLeft className="ml-2 h-5 w-5 rotate-180" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Demo;