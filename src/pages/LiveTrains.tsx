import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Train, Clock, MapPin } from "lucide-react";

interface TrainSchedule {
  id: string;
  name: string;
  number: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  status: "on-time" | "delayed" | "cancelled";
  delay?: string;
  platform: string;
}

const LiveTrains = () => {
  const navigate = useNavigate();
  const [trains] = useState<TrainSchedule[]>([
    {
      id: "1",
      name: "Shatabdi Express",
      number: "12027",
      from: "Mumbai Central",
      to: "Pune",
      departure: "06:00",
      arrival: "09:30",
      status: "on-time",
      platform: "Platform 3"
    },
    {
      id: "2",
      name: "Deccan Express",
      number: "11007",
      from: "Mumbai CST",
      to: "Pune",
      departure: "07:15",
      arrival: "10:45",
      status: "delayed",
      delay: "+15 min",
      platform: "Platform 5"
    },
    {
      id: "3",
      name: "Intercity Express",
      number: "12125",
      from: "Mumbai Central",
      to: "Pune",
      departure: "14:30",
      arrival: "18:00",
      status: "on-time",
      platform: "Platform 2"
    },
    {
      id: "4",
      name: "Pragati Express",
      number: "12139",
      from: "Mumbai CST",
      to: "Pune",
      departure: "21:15",
      arrival: "00:45",
      status: "cancelled",
      platform: "Platform 4"
    },
    {
      id: "5",
      name: "Sahyadri Express",
      number: "11029",
      from: "Mumbai CST",
      to: "Pune",
      departure: "16:45",
      arrival: "20:30",
      status: "delayed",
      delay: "+25 min",
      platform: "Platform 1"
    }
  ]);

  const getStatusBadge = (status: string, delay?: string) => {
    switch (status) {
      case "on-time":
        return <Badge className="status-on-time">On Time</Badge>;
      case "delayed":
        return <Badge className="status-delayed">Delayed {delay}</Badge>;
      case "cancelled":
        return <Badge className="status-cancelled">Cancelled</Badge>;
      default:
        return <Badge>Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate("/")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            
            <div className="flex items-center gap-2">
              <Train className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold text-primary">Live Train Schedule</h1>
            </div>
          </div>
          
          <div className="text-right">
            <p className="text-sm font-medium">{new Date().toLocaleTimeString()}</p>
            <p className="text-xs text-muted-foreground">Live Updates</p>
          </div>
        </div>
      </header>

      {/* Train Schedule */}
      <div className="container mx-auto px-4 py-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-2">Mumbai - Pune Route</h2>
          <p className="text-muted-foreground">Real-time train schedules and status updates</p>
        </div>

        <div className="space-y-4">
          {trains.map((train) => (
            <Card key={train.id} className="railway-control-panel hover:shadow-lg transition-all duration-300">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                      <Train className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold">{train.name}</h3>
                      <p className="text-sm text-muted-foreground">{train.number}</p>
                    </div>
                  </div>
                  
                  {getStatusBadge(train.status, train.delay)}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Route</p>
                      <p className="font-medium">{train.from} → {train.to}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Departure - Arrival</p>
                      <p className="font-medium">{train.departure} - {train.arrival}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Train className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm text-muted-foreground">Platform</p>
                      <p className="font-medium">{train.platform}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveTrains;