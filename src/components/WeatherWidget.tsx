import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CloudRain, 
  Sun, 
  Cloud, 
  CloudSnow, 
  Wind,
  Thermometer,
  Droplets,
  Eye
} from "lucide-react";

interface WeatherData {
  location: string;
  temperature: number;
  humidity: number;
  windSpeed: number;
  visibility: number;
  condition: "sunny" | "cloudy" | "rainy" | "stormy";
  forecast: string;
  railwayImpact: "none" | "low" | "moderate" | "high";
}

const WeatherWidget = () => {
  const [weatherData, setWeatherData] = useState<WeatherData>({
    location: "Mumbai Central",
    temperature: 28,
    humidity: 75,
    windSpeed: 12,
    visibility: 8.5,
    condition: "cloudy",
    forecast: "Light rain expected in next 2 hours",
    railwayImpact: "low"
  });

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      
      // Simulate real-time weather updates
      setWeatherData(prev => ({
        ...prev,
        temperature: prev.temperature + (Math.random() - 0.5) * 2,
        humidity: Math.max(30, Math.min(90, prev.humidity + (Math.random() - 0.5) * 10)),
        windSpeed: Math.max(0, prev.windSpeed + (Math.random() - 0.5) * 5),
        visibility: Math.max(1, Math.min(10, prev.visibility + (Math.random() - 0.5) * 2))
      }));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(timer);
  }, []);

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case "sunny": return <Sun className="h-4 w-4 text-yellow-500" />;
      case "cloudy": return <Cloud className="h-4 w-4 text-gray-500" />;
      case "rainy": return <CloudRain className="h-4 w-4 text-blue-500" />;
      case "stormy": return <CloudSnow className="h-4 w-4 text-purple-500" />;
      default: return <Cloud className="h-4 w-4 text-gray-500" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case "none": return "bg-accent/20 text-accent border-accent/30";
      case "low": return "bg-warning/20 text-warning border-warning/30";
      case "moderate": return "bg-warning/30 text-warning border-warning/40";
      case "high": return "bg-destructive/20 text-destructive border-destructive/30";
      default: return "bg-muted/20 text-muted-foreground border-muted/30";
    }
  };

  return (
    <Card className="railway-control-panel min-w-[300px]">
      <div className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            {getWeatherIcon(weatherData.condition)}
            <div>
              <p className="text-sm font-medium">{weatherData.location}</p>
              <p className="text-xs text-muted-foreground">
                Live Weather • {currentTime.toLocaleTimeString()}
              </p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-bold">{Math.round(weatherData.temperature)}°C</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">
          <div className="flex items-center gap-2">
            <Droplets className="h-3 w-3 text-blue-500" />
            <span className="text-xs">Humidity: {Math.round(weatherData.humidity)}%</span>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="h-3 w-3 text-gray-500" />
            <span className="text-xs">Wind: {Math.round(weatherData.windSpeed)} km/h</span>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="h-3 w-3 text-green-500" />
            <span className="text-xs">Visibility: {weatherData.visibility.toFixed(1)} km</span>
          </div>
          <div className="flex items-center gap-2">
            <Thermometer className="h-3 w-3 text-red-500" />
            <span className="text-xs">Feels like {Math.round(weatherData.temperature + 2)}°C</span>
          </div>
        </div>

        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">{weatherData.forecast}</p>
          
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium">Railway Impact:</span>
            <Badge className={getImpactColor(weatherData.railwayImpact)} variant="outline">
              {weatherData.railwayImpact} impact
            </Badge>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default WeatherWidget;