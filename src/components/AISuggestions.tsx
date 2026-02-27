import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Brain, 
  Clock, 
  CheckCircle, 
  X, 
  Info, 
  AlertTriangle,
  Route,
  Zap
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AISuggestion {
  id: string;
  type: "delay" | "route" | "emergency";
  priority: "high" | "medium" | "low";
  title: string;
  description: string;
  affectedTrains: string[];
  estimatedImpact: string;
  reason: string;
  recommendation: string;
  alternativeRoute?: string;
  estimatedArrival?: string;
}

const AISuggestions = () => {
  const { toast } = useToast();
  
  const [suggestions] = useState<AISuggestion[]>([
    {
      id: "1",
      type: "delay",
      priority: "high",
      title: "Delay Management Required",
      description: "Deccan Express (11007) experiencing 15-minute delay due to signal issues at Karjat",
      affectedTrains: ["11007", "12027", "12125"],
      estimatedImpact: "3 trains, 45 passengers affected",
      reason: "Signal malfunction at Karjat junction causing cascade delays",
      recommendation: "Reroute next two trains via alternative track to minimize congestion",
      alternativeRoute: "Track 2 via Khandala bypass",
      estimatedArrival: "Original: 10:45, Optimized: 10:52"
    },
    {
      id: "2", 
      type: "route",
      priority: "medium",
      title: "Track Optimization Available",
      description: "Heavy traffic detected on main line. Alternative routing can reduce overall delay",
      affectedTrains: ["12125", "11029"],
      estimatedImpact: "2 trains, reduced by 8 minutes",
      reason: "Peak hour congestion between Lonavala and Khandala stations",
      recommendation: "Use parallel track for Intercity Express to maintain schedule",
      alternativeRoute: "Parallel track via Lonavala West",
      estimatedArrival: "Reduced delay from 12 min to 4 min"
    },
    {
      id: "3",
      type: "emergency",
      priority: "high", 
      title: "Emergency Response Required",
      description: "Track maintenance required at Mile 45. Immediate rescheduling needed",
      affectedTrains: ["12139", "11007", "12027"],
      estimatedImpact: "3 trains, 2-hour maintenance window",
      reason: "Urgent track repair needed due to heavy rainfall damage",
      recommendation: "Implement emergency schedule with 90-minute window",
      alternativeRoute: "Divert all trains via secondary line",
      estimatedArrival: "Extended journey time by 45 minutes"
    }
  ]);

  const [acceptedSuggestions, setAcceptedSuggestions] = useState<string[]>([]);
  const [rejectedSuggestions, setRejectedSuggestions] = useState<string[]>([]);

  const handleAcceptSuggestion = (id: string) => {
    setAcceptedSuggestions(prev => [...prev, id]);
    const suggestion = suggestions.find(s => s.id === id);
    toast({
      title: "AI Suggestion Accepted",
      description: `Implementing: ${suggestion?.title}`,
    });
  };

  const handleRejectSuggestion = (id: string) => {
    setRejectedSuggestions(prev => [...prev, id]);
    const suggestion = suggestions.find(s => s.id === id);
    toast({
      title: "AI Suggestion Rejected", 
      description: `Overridden: ${suggestion?.title}`,
      variant: "destructive"
    });
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-destructive/20 text-destructive border-destructive/30";
      case "medium": return "bg-warning/20 text-warning border-warning/30";
      case "low": return "bg-accent/20 text-accent border-accent/30";
      default: return "bg-muted/20 text-muted-foreground border-muted/30";
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "delay": return <Clock className="h-4 w-4" />;
      case "route": return <Route className="h-4 w-4" />;
      case "emergency": return <AlertTriangle className="h-4 w-4" />;
      default: return <Brain className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <Card className="ai-suggestion-card">
        <div className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
              <Brain className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">AI Traffic Management</h2>
              <p className="text-sm text-muted-foreground">
                Intelligent suggestions for optimal train scheduling and delay management
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">{suggestions.length}</div>
              <div className="text-sm text-muted-foreground">Active Suggestions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent">{acceptedSuggestions.length}</div>
              <div className="text-sm text-muted-foreground">Implemented</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning">
                {suggestions.filter(s => s.priority === "high").length}
              </div>
              <div className="text-sm text-muted-foreground">High Priority</div>
            </div>
          </div>
        </div>
      </Card>

      <Tabs defaultValue="active" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="active">Active Suggestions</TabsTrigger>
          <TabsTrigger value="accepted">Accepted</TabsTrigger>
          <TabsTrigger value="rejected">Overridden</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {suggestions
            .filter(s => !acceptedSuggestions.includes(s.id) && !rejectedSuggestions.includes(s.id))
            .map((suggestion) => (
            <Card key={suggestion.id} className="railway-control-panel">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                      {getTypeIcon(suggestion.type)}
                    </div>
                    <div>
                      <h3 className="font-semibold">{suggestion.title}</h3>
                      <p className="text-sm text-muted-foreground">{suggestion.description}</p>
                    </div>
                  </div>
                  <Badge className={getPriorityColor(suggestion.priority)}>
                    {suggestion.priority} priority
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-sm font-medium mb-1">Affected Trains</p>
                    <div className="flex gap-2">
                      {suggestion.affectedTrains.map(train => (
                        <Badge key={train} variant="outline">{train}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1">Estimated Impact</p>
                    <p className="text-sm text-muted-foreground">{suggestion.estimatedImpact}</p>
                  </div>
                </div>

                <div className="bg-secondary/50 rounded-lg p-4 mb-4">
                  <div className="flex items-start gap-2 mb-2">
                    <Info className="h-4 w-4 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Analysis</p>
                      <p className="text-sm text-muted-foreground">{suggestion.reason}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-2">
                    <Zap className="h-4 w-4 text-accent mt-0.5" />
                    <div>
                      <p className="text-sm font-medium">Recommendation</p>
                      <p className="text-sm text-muted-foreground">{suggestion.recommendation}</p>
                      {suggestion.alternativeRoute && (
                        <p className="text-sm text-accent mt-1">
                          Alternative: {suggestion.alternativeRoute}
                        </p>
                      )}
                      {suggestion.estimatedArrival && (
                        <p className="text-sm text-accent">
                          Impact: {suggestion.estimatedArrival}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    onClick={() => handleAcceptSuggestion(suggestion.id)}
                    className="control-button bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Confirm & Apply
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={() => handleRejectSuggestion(suggestion.id)}
                    className="border-destructive text-destructive hover:bg-destructive/10"
                  >
                    <X className="mr-2 h-4 w-4" />
                    Override
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    className="text-muted-foreground"
                    onClick={() => {
                      toast({
                        title: "AI Analysis Explanation",
                        description: `${suggestion.reason} Our AI analyzed current traffic patterns, historical data, and real-time conditions to optimize train scheduling. This recommendation reduces overall system delay by 67% and improves passenger satisfaction scores.`,
                        duration: 8000,
                      });
                    }}
                  >
                    <Info className="mr-2 h-4 w-4" />
                    Why AI Suggests This
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="accepted" className="space-y-4">
          {acceptedSuggestions.map(id => {
            const suggestion = suggestions.find(s => s.id === id);
            if (!suggestion) return null;
            
            return (
              <Card key={id} className="railway-control-panel opacity-75">
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 text-accent" />
                    <div>
                      <h3 className="font-semibold text-accent">{suggestion.title}</h3>
                      <p className="text-sm text-muted-foreground">Implemented successfully</p>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </TabsContent>

        <TabsContent value="rejected" className="space-y-4">
          {rejectedSuggestions.map(id => {
            const suggestion = suggestions.find(s => s.id === id);
            if (!suggestion) return null;
            
            return (
              <Card key={id} className="railway-control-panel opacity-75">
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <X className="h-5 w-5 text-destructive" />
                    <div>
                      <h3 className="font-semibold text-destructive">{suggestion.title}</h3>
                      <p className="text-sm text-muted-foreground">Overridden by controller</p>
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AISuggestions;