import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  ShieldAlert, 
  AlertTriangle, 
  Phone, 
  Radio,
  MapPin,
  Clock,
  Users,
  Wrench,
  Zap,
  Car,
  Train,
  Activity
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface EmergencyEvent {
  id: string;
  type: "accident" | "technical" | "weather" | "security" | "medical";
  severity: "critical" | "high" | "medium";
  title: string;
  location: string;
  description: string;
  affectedTrains: string[];
  estimatedDuration: string;
  responseTeam: string[];
  status: "active" | "responding" | "resolved";
  reportedAt: string;
  actionsTaken: string[];
}

const EmergencyManagement = () => {
  const { toast } = useToast();
  
  const [emergencies] = useState<EmergencyEvent[]>([
    {
      id: "EMG001",
      type: "technical",
      severity: "critical",
      title: "Signal System Failure",
      location: "Karjat Junction - Track 2",
      description: "Complete signal system failure causing traffic halt on main line",
      affectedTrains: ["11007", "12027", "12125", "11029"],
      estimatedDuration: "2-3 hours",
      responseTeam: ["Signal Maintenance", "Traffic Control", "Emergency Response"],
      status: "responding",
      reportedAt: "10:45 AM",
      actionsTaken: [
        "Emergency stop signals activated",
        "Maintenance team dispatched",
        "Alternative route planning initiated",
        "Passenger announcements made"
      ]
    },
    {
      id: "EMG002", 
      type: "weather",
      severity: "high",
      title: "Heavy Rainfall Alert",
      location: "Lonavala - Khandala Section",
      description: "Heavy rainfall causing waterlogging on tracks, visibility reduced",
      affectedTrains: ["12139", "11007"],
      estimatedDuration: "4-6 hours",
      responseTeam: ["Weather Monitoring", "Track Maintenance", "Safety Team"],
      status: "active",
      reportedAt: "09:30 AM",
      actionsTaken: [
        "Speed restrictions implemented",
        "Continuous track monitoring",
        "Weather updates every 15 minutes"
      ]
    },
    {
      id: "EMG003",
      type: "medical",
      severity: "medium", 
      title: "Medical Emergency Onboard",
      location: "Train 12027 - Between Pune & Lonavala",
      description: "Passenger requires immediate medical attention",
      affectedTrains: ["12027"],
      estimatedDuration: "30 minutes",
      responseTeam: ["Medical Team", "Train Crew", "Station Master"],
      status: "responding",
      reportedAt: "11:15 AM",
      actionsTaken: [
        "Medical team contacted",
        "Priority routing to nearest station",
        "Ambulance arranged at destination"
      ]
    }
  ]);

  const [selectedEmergency, setSelectedEmergency] = useState<string | null>(null);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "bg-destructive/20 text-destructive border-destructive/30";
      case "high": return "bg-warning/20 text-warning border-warning/30";
      case "medium": return "bg-accent/20 text-accent border-accent/30";
      default: return "bg-muted/20 text-muted-foreground border-muted/30";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-destructive/20 text-destructive";
      case "responding": return "bg-warning/20 text-warning";
      case "resolved": return "bg-accent/20 text-accent";
      default: return "bg-muted/20 text-muted-foreground";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "accident": return <Car className="h-4 w-4" />;
      case "technical": return <Wrench className="h-4 w-4" />;
      case "weather": return <AlertTriangle className="h-4 w-4" />;
      case "security": return <ShieldAlert className="h-4 w-4" />;
      case "medical": return <Activity className="h-4 w-4" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  const handleEmergencyResponse = (action: string, emergencyId: string) => {
    toast({
      title: "Emergency Action Initiated",
      description: `${action} activated for emergency ${emergencyId}`,
    });
  };

  const criticalEmergencies = emergencies.filter(e => e.severity === "critical");

  return (
    <div className="space-y-6">
      {/* Critical Alerts */}
      {criticalEmergencies.length > 0 && (
        <Alert className="border-destructive/50 bg-destructive/10">
          <ShieldAlert className="h-4 w-4 text-destructive" />
          <AlertDescription className="text-destructive">
            <strong>CRITICAL EMERGENCY ACTIVE:</strong> {criticalEmergencies.length} critical situation(s) require immediate attention.
          </AlertDescription>
        </Alert>
      )}

      {/* Emergency Overview */}
      <Card className="railway-control-panel">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-destructive/20 rounded-lg flex items-center justify-center">
              <ShieldAlert className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">Emergency Control Center</h2>
              <p className="text-sm text-muted-foreground">
                Real-time emergency monitoring and response coordination
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-destructive">
                {emergencies.filter(e => e.status === "active" || e.status === "responding").length}
              </div>
              <div className="text-sm text-muted-foreground">Active Emergencies</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">
                {emergencies.filter(e => e.severity === "critical").length}
              </div>
              <div className="text-sm text-muted-foreground">Critical Level</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">
                {emergencies.reduce((acc, e) => acc + e.affectedTrains.length, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Trains Affected</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">95%</div>
              <div className="text-sm text-muted-foreground">Response Rate</div>
            </div>
          </div>
        </div>
      </Card>

      {/* Emergency Quick Actions */}
      <Card className="railway-control-panel">
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Emergency Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button
              variant="outline"
              className="flex items-center gap-2 border-destructive text-destructive hover:bg-destructive/10"
              onClick={() => handleEmergencyResponse("Emergency Stop", "ALL")}
            >
              <AlertTriangle className="h-4 w-4" />
              Emergency Stop
            </Button>
            <Button
              variant="outline"
              className="flex items-center gap-2"
              onClick={() => handleEmergencyResponse("Medical Response", "MED")}
            >
              <Activity className="h-4 w-4" />
              Medical Response
            </Button>
            <Button
              variant="outline"
              className="flex items-center gap-2"
              onClick={() => handleEmergencyResponse("Fire Department", "FIRE")}
            >
              <Phone className="h-4 w-4" />
              Fire Department
            </Button>
            <Button
              variant="outline"
              className="flex items-center gap-2"
              onClick={() => handleEmergencyResponse("Communication", "COMM")}
            >
              <Radio className="h-4 w-4" />
              Emergency Comm
            </Button>
          </div>
        </div>
      </Card>

      {/* Emergency List */}
      <Tabs defaultValue="active" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="active">Active Emergencies</TabsTrigger>
          <TabsTrigger value="responding">In Progress</TabsTrigger>
          <TabsTrigger value="resolved">Resolved</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {emergencies
            .filter(e => e.status === "active")
            .map((emergency) => (
            <Card key={emergency.id} className="railway-control-panel">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-destructive/20 rounded-lg flex items-center justify-center">
                      {getTypeIcon(emergency.type)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold">{emergency.title}</h3>
                        <Badge className={getSeverityColor(emergency.severity)}>
                          {emergency.severity}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {emergency.location}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className={getStatusColor(emergency.status)}>
                      {emergency.status}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">
                      <Clock className="h-3 w-3 inline mr-1" />
                      {emergency.reportedAt}
                    </p>
                  </div>
                </div>

                <p className="text-sm mb-4">{emergency.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-sm font-medium mb-1">Affected Trains</p>
                    <div className="flex gap-1 flex-wrap">
                      {emergency.affectedTrains.map(train => (
                        <Badge key={train} variant="outline" className="text-xs">
                          <Train className="h-3 w-3 mr-1" />
                          {train}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Response Team</p>
                    <div className="flex gap-1 flex-wrap">
                      {emergency.responseTeam.map(team => (
                        <Badge key={team} variant="secondary" className="text-xs">
                          <Users className="h-3 w-3 mr-1" />
                          {team}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Est. Duration</p>
                    <p className="text-sm text-muted-foreground">{emergency.estimatedDuration}</p>
                  </div>
                </div>

                <div className="bg-secondary/50 rounded-lg p-3 mb-4">
                  <p className="text-sm font-medium mb-2">Actions Taken:</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {emergency.actionsTaken.map((action, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-1 h-1 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-3">
                  <Button
                    className="control-button bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                    onClick={() => handleEmergencyResponse("Escalate", emergency.id)}
                  >
                    <ShieldAlert className="mr-2 h-4 w-4" />
                    Escalate Emergency
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={() => handleEmergencyResponse("Update Status", emergency.id)}
                  >
                    <Activity className="mr-2 h-4 w-4" />
                    Update Status
                  </Button>
                  
                  <Button
                    variant="ghost"
                    onClick={() => handleEmergencyResponse("Contact Team", emergency.id)}
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    Contact Response Team
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="responding" className="space-y-4">
          {emergencies
            .filter(e => e.status === "responding")
            .map((emergency) => (
            <Card key={emergency.id} className="railway-control-panel">
              <div className="p-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-warning/20 rounded-lg flex items-center justify-center">
                    {getTypeIcon(emergency.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold">{emergency.title}</h3>
                      <Badge className={getStatusColor(emergency.status)}>
                        In Progress
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{emergency.location}</p>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="resolved" className="space-y-4">
          <Card className="railway-control-panel">
            <div className="p-6 text-center">
              <p className="text-muted-foreground">No resolved emergencies in the last 24 hours</p>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default EmergencyManagement;