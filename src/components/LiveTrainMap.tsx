import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Train, MapPin, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface TrainPosition {
  id: string;
  name: string;
  number: string;
  position: number; // 0-100 percentage along route
  status: "on-time" | "delayed" | "cancelled";
  delay?: string;
  nextStation: string;
  currentStation?: string;
  isMoving: boolean;
  route: "main" | "emergency";
}

interface Station {
  id: string;
  name: string;
  position: number; // 0-100 percentage along route
}

const LiveTrainMap = () => {
  const [trains, setTrains] = useState<TrainPosition[]>([
    {
      id: "1",
      name: "Shatabdi Express",
      number: "12027",
      position: 25,
      status: "on-time",
      nextStation: "Lonavala",
      isMoving: true,
      route: "main"
    },
    {
      id: "2",
      name: "Deccan Express", 
      number: "11007",
      position: 60,
      status: "delayed",
      delay: "+15 min",
      nextStation: "Pune",
      currentStation: "Khandala",
      isMoving: false,
      route: "main"
    },
    {
      id: "3",
      name: "Intercity Express",
      number: "12125", 
      position: 10,
      status: "on-time",
      nextStation: "Karjat",
      isMoving: true,
      route: "main"
    }
  ]);

  const [selectedTrain, setSelectedTrain] = useState<string | null>(null);

  const stations: Station[] = [
    { id: "mumbai", name: "Mumbai Central", position: 0 },
    { id: "karjat", name: "Karjat", position: 20 },
    { id: "lonavala", name: "Lonavala", position: 40 },
    { id: "khandala", name: "Khandala", position: 55 },
    { id: "pune", name: "Pune", position: 100 }
  ];

  // Simulate train movement
  useEffect(() => {
    const interval = setInterval(() => {
      setTrains(prevTrains => 
        prevTrains.map(train => {
          if (!train.isMoving) return train;
          
          let newPosition = train.position + 0.5; // Move 0.5% per second
          let isMoving = true;
          let currentStation = train.currentStation;
          
          // Check if train reached a station
          const nearestStation = stations.find(station => 
            Math.abs(station.position - newPosition) < 2
          );
          
          if (nearestStation && train.position < nearestStation.position) {
            newPosition = nearestStation.position;
            isMoving = false;
            currentStation = nearestStation.name;
            
            // Resume movement after 3 seconds at station
            setTimeout(() => {
              setTrains(trains => 
                trains.map(t => 
                  t.id === train.id ? { ...t, isMoving: true, currentStation: undefined } : t
                )
              );
            }, 3000);
          }
          
          // Reset to start if reached end
          if (newPosition >= 100) {
            newPosition = 0;
            currentStation = "Mumbai Central";
            isMoving = false;
            
            setTimeout(() => {
              setTrains(trains => 
                trains.map(t => 
                  t.id === train.id ? { ...t, isMoving: true, currentStation: undefined } : t
                )
              );
            }, 2000);
          }
          
          return {
            ...train,
            position: newPosition,
            isMoving,
            currentStation
          };
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "on-time": return "text-accent";
      case "delayed": return "text-warning"; 
      case "cancelled": return "text-destructive";
      default: return "text-muted-foreground";
    }
  };

  const switchTrainRoute = (trainId: string) => {
    setTrains(prevTrains => 
      prevTrains.map(train => 
        train.id === trainId 
          ? { 
              ...train, 
              route: train.route === "main" ? "emergency" : "main",
              // Add visual feedback by temporarily stopping the train
              isMoving: false
            }
          : train
      )
    );
    
    // Resume movement after route switch animation
    setTimeout(() => {
      setTrains(prevTrains => 
        prevTrains.map(train => 
          train.id === trainId 
            ? { ...train, isMoving: true }
            : train
        )
      );
    }, 1000);
  };

  return (
    <div className="space-y-6">
      {/* Route Map */}
      <div className="railway-map-container p-6 h-96">
        <div className="relative w-full h-full">
          {/* Railway Tracks */}
          <div className="absolute top-1/2 left-4 right-4 transform -translate-y-1/2">
            {/* Main track line */}
            <div className="relative h-2 bg-railway-gray rounded-full -translate-y-3">
              {/* Track details */}
              <div className="absolute inset-0 bg-gradient-to-r from-railway-gray to-muted rounded-full opacity-60" />
              <div className="absolute top-0 left-0 right-0 h-px bg-foreground/20" />
              <div className="absolute bottom-0 left-0 right-0 h-px bg-background/40" />
            </div>
            
            {/* Emergency/Dual track line */}
            <div className="relative h-2 bg-warning/40 rounded-full translate-y-3 border border-warning/60">
              {/* Emergency track details */}
              <div className="absolute inset-0 bg-gradient-to-r from-warning/30 to-warning/50 rounded-full opacity-60" />
              <div className="absolute top-0 left-0 right-0 h-px bg-warning/40" />
              <div className="absolute bottom-0 left-0 right-0 h-px bg-warning/20" />
            </div>
            
            {/* Railway ties for both tracks */}
            {Array.from({ length: 20 }, (_, i) => (
              <div key={`ties-${i}`}>
                {/* Main track ties */}
                <div
                  className="absolute w-1 h-4 bg-railway-gray/60 -top-4 transform -translate-x-1/2"
                  style={{ left: `${i * 5}%` }}
                />
                {/* Emergency track ties */}
                <div
                  className="absolute w-1 h-4 bg-warning/40 top-2 transform -translate-x-1/2"
                  style={{ left: `${i * 5}%` }}
                />
              </div>
            ))}
            
            {/* Emergency route label */}
            <div className="absolute right-0 top-6 bg-warning/20 border border-warning/40 px-2 py-1 rounded text-xs font-medium text-warning">
              Emergency Route
            </div>
          </div>

          {/* Stations */}
          {stations.map((station) => (
            <div
              key={station.id}
              className="absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2"
              style={{ left: `${4 + (station.position * 0.92)}%` }}
            >
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 bg-primary rounded-full border-2 border-background shadow-lg mb-2" />
                <div className="bg-card/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-center min-w-20">
                  {station.name}
                </div>
              </div>
            </div>
          ))}

          {/* Trains */}
          {trains.map((train) => (
            <div
              key={train.id}
              className={cn(
                "absolute transform -translate-x-1/2 cursor-pointer transition-all duration-700 ease-in-out",
                train.route === "main" ? "top-1/2 -translate-y-6" : "top-1/2 translate-y-2",
                train.isMoving ? "animate-pulse-glow" : ""
              )}
              style={{ 
                left: `${4 + (train.position * 0.92)}%`,
              }}
              onClick={() => setSelectedTrain(train.id === selectedTrain ? null : train.id)}
            >
              <div className="relative">
                <Train 
                  className={cn(
                    "h-6 w-6 train-icon transition-all duration-500",
                    getStatusColor(train.status),
                    train.route === "emergency" ? "text-warning drop-shadow-lg" : "",
                    train.isMoving ? "animate-bounce" : ""
                  )}
                />
                {!train.isMoving && (
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-warning rounded-full animate-pulse" />
                )}
                
                {/* Route indicator */}
                {train.route === "emergency" && (
                  <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-warning/30 border border-warning/60 px-1.5 py-0.5 rounded text-xs font-bold text-warning animate-pulse">
                    EMERGENCY
                  </div>
                )}
                
                {/* Train tooltip on hover */}
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
                  <div className="bg-card/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-xl border border-border min-w-40">
                    <p className="font-semibold text-sm">{train.name}</p>
                    <p className="text-xs text-muted-foreground">{train.number}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <div className={cn("w-2 h-2 rounded-full", {
                        "bg-accent": train.status === "on-time",
                        "bg-warning": train.status === "delayed",
                        "bg-destructive": train.status === "cancelled"
                      })} />
                      <span className="text-xs">
                        {train.status === "delayed" ? `Delayed ${train.delay}` : train.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <div className={cn("w-2 h-2 rounded-full", {
                        "bg-primary": train.route === "main",
                        "bg-warning animate-pulse": train.route === "emergency"
                      })} />
                      <span className={cn("text-xs font-medium", {
                        "text-warning": train.route === "emergency"
                      })}>
                        {train.route.toUpperCase()} Route
                      </span>
                    </div>
                    {train.currentStation && (
                      <p className="text-xs text-muted-foreground mt-1">
                        At: {train.currentStation}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Train Details */}
      {selectedTrain && (
        <Card className="ai-suggestion-card animate-fade-in">
          {(() => {
            const train = trains.find(t => t.id === selectedTrain);
            if (!train) return null;
            
            return (
              <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold">{train.name}</h3>
                    <p className="text-sm text-muted-foreground">{train.number}</p>
                  </div>
                  <Badge className={cn({
                    "status-on-time": train.status === "on-time",
                    "status-delayed": train.status === "delayed", 
                    "status-cancelled": train.status === "cancelled"
                  })}>
                    {train.status === "delayed" ? `Delayed ${train.delay}` : train.status}
                  </Badge>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-muted-foreground">Next Station</p>
                      <p className="font-medium">{train.nextStation}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className={cn("h-4 w-4 rounded-full", {
                      "bg-primary": train.route === "main",
                      "bg-warning": train.route === "emergency"
                    })} />
                    <div>
                      <p className="text-muted-foreground">Route</p>
                      <p className="font-medium capitalize">{train.route}</p>
                    </div>
                  </div>
                  
                  {train.currentStation && (
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-muted-foreground">Current Location</p>
                        <p className="font-medium">{train.currentStation}</p>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="mt-3 pt-3 border-t border-border">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => switchTrainRoute(train.id)}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                        train.route === "emergency" 
                          ? "bg-warning/20 text-warning border-2 border-warning/60 hover:bg-warning/30 shadow-lg shadow-warning/20"
                          : "bg-warning/10 text-warning border-2 border-warning/40 hover:bg-warning/20 hover:border-warning/60"
                      )}
                    >
                      <div className="w-4 h-4 flex items-center justify-center">
                        {train.route === "emergency" ? "⚡" : "⚠️"}
                      </div>
                      {train.route === "main" ? "Emergency Route" : "Main Route"}
                    </button>
                    <div className={cn(
                      "px-3 py-1 rounded-full text-xs font-bold",
                      train.route === "emergency" 
                        ? "bg-warning/20 text-warning border border-warning/40"
                        : "bg-primary/20 text-primary border border-primary/40"
                    )}>
                      {train.route.toUpperCase()}
                    </div>
                  </div>
                </div>
                
                <div className="mt-3 pt-3 border-t border-border">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{Math.round(train.position)}%</span>
                  </div>
                  <div className="mt-2 w-full bg-secondary rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${train.position}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })()}
        </Card>
      )}
    </div>
  );
};

export default LiveTrainMap;