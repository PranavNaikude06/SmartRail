import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import { 
  Train, 
  Brain, 
  MapPin, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  Settings,
  LogOut,
  Home,
  Zap,
  Route,
  ShieldAlert,
  CloudRain
} from "lucide-react";
import LiveTrainMap from "@/components/LiveTrainMap";
import AISuggestions from "@/components/AISuggestions";
import TrainControls from "@/components/TrainControls";
import EmergencyManagement from "@/components/EmergencyManagement";
import WeatherWidget from "@/components/WeatherWidget";

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Train className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold text-primary">RAILOPTICS</h1>
              <p className="text-sm text-muted-foreground">Controller Dashboard</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <WeatherWidget />
            <div className="text-right">
              <p className="text-sm font-medium">{currentTime.toLocaleTimeString()}</p>
              <p className="text-xs text-muted-foreground">{currentTime.toLocaleDateString()}</p>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/")}
              className="flex items-center gap-2"
            >
              <Home className="h-4 w-4" />
              Back to Dashboard
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLogout}
              className="flex items-center gap-2 text-destructive hover:text-destructive"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      {/* Status Overview */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card className="railway-control-panel">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">On Time</p>
                <p className="text-2xl font-bold text-accent">247</p>
              </div>
            </div>
          </Card>
          
          <Card className="railway-control-panel">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-warning/20 rounded-lg flex items-center justify-center">
                <Clock className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Delayed</p>
                <p className="text-2xl font-bold text-warning">23</p>
              </div>
            </div>
          </Card>
          
          <Card className="railway-control-panel">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-destructive/20 rounded-lg flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Cancelled</p>
                <p className="text-2xl font-bold text-destructive">3</p>
              </div>
            </div>
          </Card>
          
          <Card className="railway-control-panel">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                <Train className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Active</p>
                <p className="text-2xl font-bold text-primary">273</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Main Dashboard */}
        <Tabs defaultValue="live-map" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="live-map" className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Live Train Map
            </TabsTrigger>
            <TabsTrigger value="ai-mode" className="flex items-center gap-2">
              <Brain className="h-4 w-4" />
              AI Mode
            </TabsTrigger>
            <TabsTrigger value="emergency" className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4" />
              Emergency
            </TabsTrigger>
            <TabsTrigger value="track-check" className="flex items-center gap-2">
              <Route className="h-4 w-4" />
              Track Check
            </TabsTrigger>
            <TabsTrigger value="train-check" className="flex items-center gap-2">
              <Zap className="h-4 w-4" />
              Train Check
            </TabsTrigger>
          </TabsList>

          <TabsContent value="live-map">
            <Card className="railway-control-panel">
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-4">Mumbai Central - Pune Route</h3>
                <LiveTrainMap />
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="ai-mode">
            <AISuggestions />
          </TabsContent>

          <TabsContent value="emergency">
            <EmergencyManagement />
          </TabsContent>

          <TabsContent value="track-check">
            <TrainControls type="track" />
          </TabsContent>

          <TabsContent value="train-check">
            <TrainControls type="train" />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;