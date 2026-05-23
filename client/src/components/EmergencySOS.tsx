import { useState, useEffect, useRef } from "react";
import { AlertTriangle, Phone, MapPin, Clock, CheckCircle, X, Shield, Heart } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface EmergencyContact {
  name: string;
  number: string;
  type: "police" | "ambulance" | "fire" | "personal";
  available: boolean;
}

interface AlertHistory {
  id: string;
  timestamp: Date;
  type: string;
  location: string;
  status: "sent" | "acknowledged" | "resolved";
}

const emergencyContacts: EmergencyContact[] = [
  { name: "Emergency Services", number: "911", type: "police", available: true },
  { name: "Ambulance", number: "911", type: "ambulance", available: true },
  { name: "Fire Department", number: "911", type: "fire", available: true },
  { name: "John Doe (Emergency Contact)", number: "+1 (555) 123-4567", type: "personal", available: true }
];

const mockAlertHistory: AlertHistory[] = [
  {
    id: "1",
    timestamp: new Date(Date.now() - 86400000), // 1 day ago
    type: "Medical Emergency",
    location: "123 Main St, Downtown",
    status: "resolved"
  },
  {
    id: "2",
    timestamp: new Date(Date.now() - 172800000), // 2 days ago
    type: "False Alarm",
    location: "456 Oak Ave, Midtown",
    status: "acknowledged"
  }
];

export function EmergencySOS() {
  const { t } = useLanguage();
  const [isActivating, setIsActivating] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [alertSent, setAlertSent] = useState(false);
  const [mouseDown, setMouseDown] = useState(false);
  const [touchStart, setTouchStart] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const startEmergencySequence = () => {
    if (isActivating) return;
    
    setIsActivating(true);
    setCountdown(3);

    intervalRef.current = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          sendEmergencyAlert();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    timeoutRef.current = setTimeout(() => {
      sendEmergencyAlert();
    }, 3000);
  };

  const cancelEmergencySequence = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    setIsActivating(false);
    setCountdown(0);
    setMouseDown(false);
    setTouchStart(false);
  };

  const sendEmergencyAlert = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    
    setIsActivating(false);
    setAlertSent(true);
    setMouseDown(false);
    setTouchStart(false);
    
    console.log('Emergency alert sent!', {
      timestamp: new Date(),
      location: 'Current Location',
      contacts: emergencyContacts
    });

    // Reset after 5 seconds
    setTimeout(() => {
      setAlertSent(false);
    }, 5000);
  };

  const handleMouseDown = () => {
    setMouseDown(true);
    startEmergencySequence();
  };

  const handleMouseUp = () => {
    if (mouseDown && isActivating) {
      cancelEmergencySequence();
    }
    setMouseDown(false);
  };

  const handleTouchStart = () => {
    setTouchStart(true);
    startEmergencySequence();
  };

  const handleTouchEnd = () => {
    if (touchStart && isActivating) {
      cancelEmergencySequence();
    }
    setTouchStart(false);
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const getContactIcon = (type: string) => {
    switch (type) {
      case "police": return <Shield className="h-4 w-4" />;
      case "ambulance": return <Heart className="h-4 w-4" />;
      case "fire": return <AlertTriangle className="h-4 w-4" />;
      case "personal": return <Phone className="h-4 w-4" />;
      default: return <Phone className="h-4 w-4" />;
    }
  };

  const getContactColor = (type: string) => {
    switch (type) {
      case "police": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "ambulance": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      case "fire": return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200";
      case "personal": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "sent": return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Sent</Badge>;
      case "acknowledged": return <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Acknowledged</Badge>;
      case "resolved": return <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Resolved</Badge>;
      default: return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          {t("emergency.title")}
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          {t("emergency.description")}
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Emergency Button Section */}
        <div className="space-y-6">
          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="text-center text-destructive">
                {t("emergency.title")}
              </CardTitle>
              <CardDescription className="text-center">
                {t("emergency.description")}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center space-y-6">
              {alertSent ? (
                <div className="space-y-4">
                  <div className="w-32 h-32 mx-auto bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-16 w-16 text-health-success" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-health-success mb-2">
                      {t("emergency.sent")}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Emergency services and contacts have been notified
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="relative">
                    <button
                      className={`w-32 h-32 mx-auto rounded-full flex items-center justify-center text-white font-bold text-lg transition-all duration-200 ${
                        isActivating 
                          ? "bg-red-600 scale-110 animate-pulse" 
                          : "bg-health-emergency hover:bg-red-600 active-elevate-2"
                      }`}
                      onMouseDown={handleMouseDown}
                      onMouseUp={handleMouseUp}
                      onMouseLeave={handleMouseUp}
                      onTouchStart={handleTouchStart}
                      onTouchEnd={handleTouchEnd}
                      data-testid="emergency-button"
                    >
                      <div className="text-center">
                        <AlertTriangle className="h-8 w-8 mx-auto mb-1" />
                        <div className="text-sm">SOS</div>
                      </div>
                    </button>
                    
                    {isActivating && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-40 h-40 border-4 border-red-500 rounded-full animate-ping opacity-75" />
                      </div>
                    )}
                  </div>

                  {isActivating && (
                    <div className="space-y-4">
                      <div className="text-center">
                        <p className="text-lg font-bold text-destructive">
                          {t("emergency.countdown", { seconds: countdown })}
                        </p>
                        <Progress value={(3 - countdown) * 33.33} className="mt-2" />
                      </div>
                      <Button
                        variant="outline"
                        onClick={cancelEmergencySequence}
                        className="w-full"
                        data-testid="button-cancel"
                      >
                        <X className="mr-2 h-4 w-4" />
                        {t("emergency.cancel")}
                      </Button>
                    </div>
                  )}

                  {!isActivating && (
                    <p className="text-sm text-muted-foreground">
                      Hold the button for 3 seconds to activate emergency alert
                    </p>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          <Alert className="border-destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription>
              <strong>Important:</strong> This will contact emergency services and your emergency contacts. 
              Only use in genuine emergencies.
            </AlertDescription>
          </Alert>
        </div>

        {/* Emergency Contacts */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Emergency Contacts
              </CardTitle>
              <CardDescription>
                These contacts will be notified when you send an emergency alert
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {emergencyContacts.map((contact, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getContactColor(contact.type)}`}>
                        {getContactIcon(contact.type)}
                      </div>
                      <div>
                        <p className="font-medium" data-testid={`contact-name-${index}`}>
                          {contact.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {contact.number}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={contact.available ? "secondary" : "destructive"}
                        className={contact.available ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" : ""}
                      >
                        {contact.available ? "Available" : "Unavailable"}
                      </Badge>
                      <Button variant="outline" size="sm" data-testid={`button-call-${index}`}>
                        <Phone className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Location Info */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Current Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Your location will be shared with emergency services:
                </p>
                <p className="font-medium" data-testid="current-location">
                  123 Main Street, Downtown, City 12345
                </p>
                <p className="text-xs text-muted-foreground">
                  Location accuracy: ±10 meters
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Alert History */}
          {mockAlertHistory.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Alerts
                </CardTitle>
                <CardDescription>
                  History of emergency alerts sent
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {mockAlertHistory.map((alert) => (
                    <div key={alert.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium text-sm" data-testid={`alert-type-${alert.id}`}>
                          {alert.type}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {alert.location}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {alert.timestamp.toLocaleDateString()} at {alert.timestamp.toLocaleTimeString()}
                        </p>
                      </div>
                      {getStatusBadge(alert.status)}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}