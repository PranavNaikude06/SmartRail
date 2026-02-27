import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Route, 
  Train, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Zap,
  TrendingUp,
  Settings
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface TrainControlsProps {
  type: "track" | "train";
}

interface TrackInfo {
  id: string;
  name: string;
  currentTrains: number;
  maxCapacity: number;
  congestionLevel: "low" | "medium" | "high";
  avgDelay: number;
  priority: number;
}

interface TrainInfo {
  id: string;
  name: string;
  number: string;
  route: string;
  routeLength: number;
  priority: "normal" | "high" | "critical";
  type: "local" | "express" | "long-distance";
  currentDelay: number;
}

const TrainControls = ({ type }: TrainControlsProps) => {
  const { toast } = useToast();
  
  const [tracks] = useState<TrackInfo[]>([
    {
      id: "track1",
      name: "Main Line (Track 1)",
      currentTrains: 8,
      maxCapacity: 12,
      congestionLevel: "high",
      avgDelay: 12,
      priority: 1
    },
    {
      id: "track2", 
      name: "Parallel Line (Track 2)",
      currentTrains: 5,
      maxCapacity: 10,
      congestionLevel: "medium",
      avgDelay: 6,
      priority: 2
    },
    {
      id: "track3",
      name: "Freight Line (Track 3)",
      currentTrains: 3,
      maxCapacity: 8,
      congestionLevel: "low",
      avgDelay: 2,
      priority: 3
    }
  ]);

  const [trains] = useState<TrainInfo[]>([
    {
      id: "train1",
      name: "Mumbai-Delhi Rajdhani",
      number: "12951",
      route: "Mumbai Central → New Delhi",
      routeLength: 1384,
      priority: "critical",
      type: "long-distance",
      currentDelay: 25
    },
    {
      id: "train2",
      name: "Shatabdi Express", 
      number: "12027",
      route: "Mumbai Central → Pune",
      routeLength: 192,
      priority: "high",
      type: "express",
      currentDelay: 5
    },
    {
      id: "train3",
      name: "Local Passenger",
      number: "51023",
      route: "Mumbai Central → Karjat",
      routeLength: 67,
      priority: "normal",
      type: "local",
      currentDelay: 3
    }
  ]);

  const handleTrackPriority = (trackId: string) => {
    toast({
      title: "Track Priority Updated",
      description: `Increased priority for ${tracks.find(t => t.id === trackId)?.name}`,
    });
  };

  const handleTrainPriority = (trainId: string) => {
    const train = trains.find(t => t.id === trainId);
    toast({
      title: "Train Priority Updated", 
      description: `Increased priority for ${train?.name} (${train?.number})`,
    });
  };

  const getCongestionColor = (level: string) => {
    switch (level) {
      case "low": return "text-accent";
      case "medium": return "text-warning";
      case "high": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "bg-destructive/20 text-destructive border-destructive/30";
      case "high": return "bg-warning/20 text-warning border-warning/30";
      case "normal": return "bg-accent/20 text-accent border-accent/30";
      default: return "bg-muted/20 text-muted-foreground border-muted/30";
    }
  };

  if (type === "track") {
    return (
      <div className="space-y-6">
        <Card className="ai-suggestion-card">
          <div className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                <Route className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">Track Management</h2>
                <p className="text-sm text-muted-foreground">
                  Monitor track congestion and optimize traffic flow
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{tracks.length}</div>
                <div className="text-sm text-muted-foreground">Active Tracks</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-warning">
                  {tracks.filter(t => t.congestionLevel === "high").length}
                </div>
                <div className="text-sm text-muted-foreground">High Congestion</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">
                  {Math.round(tracks.reduce((acc, t) => acc + (t.currentTrains / t.maxCapacity), 0) / tracks.length * 100)}%
                </div>
                <div className="text-sm text-muted-foreground">Avg Utilization</div>
              </div>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          {tracks.map((track) => (
            <Card key={track.id} className="railway-control-panel">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                      <Route className="h-4 w-4 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{track.name}</h3>
                      <p className="text-sm text-muted-foreground">
                        Priority Level: {track.priority}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge className={`${getCongestionColor(track.congestionLevel)}`}>
                      {track.congestionLevel} congestion
                    </Badge>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Track Utilization</p>
                    <div className="flex items-center gap-2">
                      <Progress 
                        value={(track.currentTrains / track.maxCapacity) * 100} 
                        className="flex-1"
                      />
                      <span className="text-sm font-medium">
                        {track.currentTrains}/{track.maxCapacity}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Avg Delay</p>
                      <p className="font-medium">{track.avgDelay} min</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Efficiency</p>
                      <p className="font-medium">
                        {Math.round((1 - track.avgDelay / 30) * 100)}%
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => handleTrackPriority(track.id)}
                    className="control-button bg-primary hover:bg-primary/90"
                  >
                    <Zap className="mr-2 h-4 w-4" />
                    Increase Priority
                  </Button>
                  
                  <Button variant="outline">
                    <Settings className="mr-2 h-4 w-4" />
                    Configure
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="ai-suggestion-card">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
              <Train className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Train Priority Management</h2>
              <p className="text-sm text-muted-foreground">
                Manage long-route trains and priority scheduling
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{trains.length}</div>
              <div className="text-sm text-muted-foreground">Active Trains</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-destructive">
                {trains.filter(t => t.priority === "critical").length}
              </div>
              <div className="text-sm text-muted-foreground">Critical Priority</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">
                {trains.filter(t => t.type === "long-distance").length}
              </div>
              <div className="text-sm text-muted-foreground">Long Distance</div>
            </div>
          </div>
        </div>
      </Card>

      <div className="space-y-4">
        {trains.map((train) => (
          <Card key={train.id} className="railway-control-panel">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Train className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{train.name}</h3>
                    <p className="text-sm text-muted-foreground">{train.number}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Badge className={getPriorityColor(train.priority)}>
                    {train.priority} priority
                  </Badge>
                  <Badge variant="outline">{train.type}</Badge>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Route</p>
                  <p className="font-medium text-sm">{train.route}</p>
                </div>
                
                <div className="flex items-center gap-2">
                  <Route className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Distance</p>
                    <p className="font-medium">{train.routeLength} km</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Current Delay</p>
                    <p className={`font-medium ${train.currentDelay > 15 ? 'text-destructive' : train.currentDelay > 5 ? 'text-warning' : 'text-accent'}`}>
                      {train.currentDelay > 0 ? `+${train.currentDelay} min` : 'On Time'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => handleTrainPriority(train.id)}
                  className="control-button bg-primary hover:bg-primary/90"
                  disabled={train.priority === "critical"}
                >
                  <Zap className="mr-2 h-4 w-4" />
                  {train.priority === "critical" ? "Max Priority" : "Increase Priority"}
                </Button>
                
                <Button variant="outline">
                  <Settings className="mr-2 h-4 w-4" />
                  Schedule
                </Button>
                
                {train.currentDelay > 10 && (
                  <Button variant="outline" className="border-warning text-warning">
                    <AlertTriangle className="mr-2 h-4 w-4" />
                    Emergency Route
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TrainControls;