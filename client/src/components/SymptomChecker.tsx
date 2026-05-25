import { useState, useRef, useEffect } from "react";
import { Send, Mic, MicOff, Bot, User, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
  severity?: "low" | "medium" | "high";
}

const quickSymptoms = [
  "Headache",
  "Fever",
  "Cough",
  "Sore throat",
  "Stomach pain",
  "Fatigue",
  "Nausea",
  "Chest pain"
];

export function SymptomChecker() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "ai",
      content: "Hello! I'm your AI health assistant. Please describe your symptoms and I'll help provide guidance. Remember, this is not a substitute for professional medical advice.",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Mock AI responses based on symptoms
  const getAIResponse = (userMessage: string): { content: string; severity: "low" | "medium" | "high" } => {
    const message = userMessage.toLowerCase();
    
    // High severity symptoms
    if (message.includes("chest pain") || message.includes("difficulty breathing") || message.includes("severe headache")) {
      return {
        content: "These symptoms could indicate a serious condition. Please seek immediate medical attention or call emergency services. Do not delay medical care.",
        severity: "high"
      };
    }
    
    // Medium severity symptoms
    if (message.includes("fever") || message.includes("persistent cough") || message.includes("severe pain")) {
      return {
        content: "Your symptoms suggest you should consult with a healthcare provider within 24-48 hours. Monitor your symptoms and seek care if they worsen. Consider rest, hydration, and over-the-counter remedies as appropriate.",
        severity: "medium"
      };
    }
    
    // Low severity symptoms
    if (message.includes("headache") || message.includes("sore throat") || message.includes("fatigue")) {
      return {
        content: "These symptoms are often manageable with self-care. Try rest, hydration, and appropriate over-the-counter medications. If symptoms persist for more than a few days or worsen, consider consulting a healthcare provider.",
        severity: "low"
      };
    }
    
    // General response
    return {
      content: "Thank you for sharing your symptoms. For a proper assessment, I'd recommend noting when symptoms started, their intensity, and any triggers. If you're concerned or symptoms are severe, please consult a healthcare professional.",
      severity: "low"
    };
  };

  const handleSubmit = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const aiResponse = getAIResponse(text);
    const aiMessage: Message = {
      id: (Date.now() + 1).toString(),
      type: "ai",
      content: aiResponse.content,
      timestamp: new Date(),
      severity: aiResponse.severity
    };

    setMessages(prev => [...prev, aiMessage]);
    setIsTyping(false);
    console.log('AI response generated', aiResponse);
  };

  const handleQuickSymptom = (symptom: string) => {
    handleSubmit(`I have ${symptom.toLowerCase()}`);
  };

  // Mock voice input
  const toggleVoiceInput = () => {
    setIsListening(!isListening);
    if (!isListening) {
      // Simulate voice recognition
      setTimeout(() => {
        setInput("I have a headache and feel tired");
        setIsListening(false);
        console.log('Voice input simulated');
      }, 2000);
    }
  };

  const getSeverityColor = (severity?: string) => {
    switch (severity) {
      case "low": return "border-l-4 border-l-health-success bg-green-50/50 dark:bg-green-950/10 border-t-0 border-r-0 border-b-0";
      case "medium": return "border-l-4 border-l-health-warning bg-yellow-50/50 dark:bg-yellow-950/10 border-t-0 border-r-0 border-b-0";
      case "high": return "border-l-4 border-l-health-critical bg-red-50/50 dark:bg-red-950/10 border-t-0 border-r-0 border-b-0";
      default: return "";
    }
  };

  const getSeverityIcon = (severity?: string) => {
    switch (severity) {
      case "low": return <CheckCircle className="h-4 w-4 text-health-success" />;
      case "medium": return <Clock className="h-4 w-4 text-health-warning" />;
      case "high": return <AlertTriangle className="h-4 w-4 text-health-critical" />;
      default: return null;
    }
  };

  const getSeverityBadge = (severity?: string) => {
    switch (severity) {
      case "low": return <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Low Priority</Badge>;
      case "medium": return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Medium Priority</Badge>;
      case "high": return <Badge variant="destructive">High Priority</Badge>;
      default: return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          AI Symptom Checker
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Describe your symptoms and get AI-powered health guidance and recommendations
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Quick Symptoms */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Quick Symptoms</CardTitle>
              <CardDescription>
                Click on common symptoms to get started
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-2">
                {quickSymptoms.map((symptom, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => handleQuickSymptom(symptom)}
                    className="text-xs rounded-full border border-border/50 hover:bg-primary/5 hover:text-primary hover:border-primary/30 transition-all duration-200"
                    data-testid={`quick-symptom-${index}`}
                  >
                    {symptom}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Alert className="mt-4">
            <AlertTriangle className="h-4 w-4" />
            <AlertDescription className="text-xs">
              <strong>Emergency:</strong> If you're experiencing severe symptoms, call emergency services immediately.
            </AlertDescription>
          </Alert>
        </div>

        <div className="lg:col-span-2">
          <Card className="h-[600px] flex flex-col subtle-glass-card border border-border/40">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-primary" />
                AI Health Assistant
              </CardTitle>
              <CardDescription>
                Chat with our AI to understand your symptoms
              </CardDescription>
            </CardHeader>
            
            <CardContent className="flex-1 flex flex-col">
              {/* Messages */}
              <ScrollArea className="flex-1 pr-4 mb-4">
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div className={`flex gap-3 max-w-[80%] ${message.type === "user" ? "flex-row-reverse" : "flex-row"}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          message.type === "user" 
                            ? "bg-primary text-primary-foreground" 
                            : "bg-muted text-muted-foreground"
                        }`}>
                          {message.type === "user" ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                        </div>
                        
                        <div className={`p-3 ${
                          message.type === "user"
                            ? "bg-gradient-to-br from-primary to-blue-600 text-white rounded-2xl rounded-tr-none shadow-sm ml-auto"
                            : `bg-muted/80 border border-border/50 rounded-2xl rounded-tl-none ${message.severity ? getSeverityColor(message.severity) : ""}`
                        }`}>
                          <div className="flex items-start gap-2">
                            <div className="flex-1">
                              <p className="text-sm" data-testid={`message-${message.id}`}>
                                {message.content}
                              </p>
                              <div className="flex items-center gap-2 mt-2">
                                <span className="text-xs opacity-70">
                                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                                {message.severity && getSeverityBadge(message.severity)}
                              </div>
                            </div>
                            {message.type === "ai" && message.severity && (
                              <div className="flex-shrink-0">
                                {getSeverityIcon(message.severity)}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                        <Bot className="h-4 w-4" />
                      </div>
                      <div className="bg-muted rounded-lg p-3">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse" />
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse delay-100" />
                          <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse delay-200" />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Input */}
              <div className="flex gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Describe your symptoms..."
                  onKeyPress={(e) => e.key === "Enter" && handleSubmit(input)}
                  disabled={isTyping}
                  data-testid="input-symptoms"
                />
                <Button
                  variant="outline"
                  size="icon"
                  onClick={toggleVoiceInput}
                  className={isListening ? "bg-red-100 dark:bg-red-900/20" : ""}
                  data-testid="button-voice"
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
                <Button
                  onClick={() => handleSubmit(input)}
                  disabled={!input.trim() || isTyping}
                  data-testid="button-send"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}