import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Train, Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center space-y-6">
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center">
            <Train className="h-12 w-12 text-primary" />
          </div>
        </div>
        
        <div>
          <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl font-semibold mb-2">Route Not Found</h2>
          <p className="text-muted-foreground mb-6 max-w-md">
            The requested railway route doesn't exist in our system. 
            Please check the path and try again.
          </p>
        </div>
        
        <Button 
          onClick={() => window.location.href = "/"}
          className="control-button bg-primary hover:bg-primary/90"
        >
          <Home className="mr-2 h-4 w-4" />
          Return to Control Center
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
