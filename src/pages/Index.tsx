import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Train, Brain, Map, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroImage from "@/assets/railway-hero-new.jpg";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent animate-fade-in">
              RAILOPTICS
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4 animate-fade-in">
              AI-Powered Prototype for Efficient Train Trafficking
            </p>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto animate-fade-in">
              Advanced railway control system designed for IRCTC controllers to optimize train scheduling, 
              minimize delays, and ensure efficient traffic management across the network.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in">
              <Button 
                size="lg" 
                className="control-button bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg"
                onClick={() => navigate("/auth")}
              >
                <Train className="mr-2 h-5 w-5" />
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="control-button border-primary text-primary hover:bg-primary/10 px-8 py-4 text-lg"
                onClick={() => navigate("/demo")}
              >
                <Brain className="mr-2 h-5 w-5" />
                Demo
              </Button>
              
              <Button 
                size="lg" 
                variant="outline" 
                className="control-button border-accent text-accent hover:bg-accent/10 px-8 py-4 text-lg"
                onClick={() => navigate("/live-trains")}
              >
                <Map className="mr-2 h-5 w-5" />
                Live Trains
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card className="railway-control-panel text-center p-8 hover:shadow-lg transition-all duration-300">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Map className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Live Train Tracking</h3>
            <p className="text-muted-foreground">
              Real-time visualization of train movements, delays, and route optimization 
              with interactive map interface.
            </p>
          </Card>

          <Card className="railway-control-panel text-center p-8 hover:shadow-lg transition-all duration-300">
            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Brain className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-xl font-semibold mb-4">AI-Powered Suggestions</h3>
            <p className="text-muted-foreground">
              Intelligent recommendations for delay management, track optimization, 
              and emergency response handling.
            </p>
          </Card>

          <Card className="railway-control-panel text-center p-8 hover:shadow-lg transition-all duration-300">
            <div className="w-16 h-16 bg-warning/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Train className="h-8 w-8 text-warning" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Priority Management</h3>
            <p className="text-muted-foreground">
              Advanced traffic control with automatic priority adjustment for 
              long-route trains and congestion management.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;