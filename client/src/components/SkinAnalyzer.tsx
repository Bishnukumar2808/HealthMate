import { useState, useRef } from "react";
import { Upload, Camera, AlertCircle, CheckCircle, Loader2, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";

interface AnalysisResult {
  condition: string;
  confidence: number;
  severity: "low" | "medium" | "high";
  recommendations: string[];
  disclaimer: string;
}

export function SkinAnalyzer() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  // Simulated AI analysis with realistic results
  const analyzeImage = async () => {
    if (!selectedFile) return;

    setIsAnalyzing(true);
    setProgress(0);

    // Simulate analysis progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setProgress(100);
    
    // Mock analysis results
    const mockResults: AnalysisResult[] = [
      {
        condition: "Healthy Skin",
        confidence: 85,
        severity: "low",
        recommendations: [
          "Continue current skincare routine",
          "Use sunscreen daily (SPF 30+)",
          "Stay hydrated and maintain good diet",
          "Regular moisturizing recommended"
        ],
        disclaimer: "This analysis is for informational purposes only. Consult a dermatologist for professional diagnosis."
      },
      {
        condition: "Mild Acne",
        confidence: 78,
        severity: "medium",
        recommendations: [
          "Use gentle, non-comedogenic cleanser",
          "Consider salicylic acid treatment",
          "Avoid touching or picking affected areas",
          "Consult dermatologist if condition worsens"
        ],
        disclaimer: "This analysis is for informational purposes only. Consult a dermatologist for professional diagnosis."
      },
      {
        condition: "Possible Dermatitis",
        confidence: 72,
        severity: "medium",
        recommendations: [
          "Use gentle, fragrance-free products",
          "Apply moisturizer regularly",
          "Avoid known irritants",
          "Consider seeing a dermatologist for proper treatment"
        ],
        disclaimer: "This analysis is for informational purposes only. Consult a dermatologist for professional diagnosis."
      }
    ];

    // Randomly select a result
    const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)];
    
    setTimeout(() => {
      setResult(randomResult);
      setIsAnalyzing(false);
      console.log('Skin analysis completed', randomResult);
    }, 500);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low": return "text-health-success";
      case "medium": return "text-health-warning";
      case "high": return "text-health-critical";
      default: return "text-muted-foreground";
    }
  };

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "low": return <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Low Risk</Badge>;
      case "medium": return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Medium Risk</Badge>;
      case "high": return <Badge variant="destructive">High Risk</Badge>;
      default: return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          AI Skin Health Analyzer
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Upload a photo of your skin concern for AI-powered analysis and personalized recommendations
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="h-5 w-5" />
              Upload Skin Photo
            </CardTitle>
            <CardDescription>
              Take a clear, well-lit photo of the skin area you want to analyze
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Upload Area */}
            <div
              className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center hover:border-muted-foreground/50 transition-colors cursor-pointer"
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => fileInputRef.current?.click()}
              data-testid="upload-area"
            >
              {preview ? (
                <div className="space-y-4">
                  <img 
                    src={preview} 
                    alt="Preview" 
                    className="max-w-full h-48 object-cover rounded-lg mx-auto"
                    data-testid="image-preview"
                  />
                  <p className="text-sm text-muted-foreground">
                    {selectedFile?.name}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
                  <div>
                    <p className="text-lg font-medium">Drop your image here</p>
                    <p className="text-sm text-muted-foreground">
                      or click to browse files
                    </p>
                  </div>
                </div>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileInputChange}
              className="hidden"
              data-testid="file-input"
            />

            {/* Analysis Button */}
            <Button
              onClick={analyzeImage}
              disabled={!selectedFile || isAnalyzing}
              className="w-full"
              size="lg"
              data-testid="button-analyze"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Camera className="mr-2 h-4 w-4" />
                  Analyze Image
                </>
              )}
            </Button>

            {/* Progress Bar */}
            {isAnalyzing && (
              <div className="space-y-2">
                <Progress value={progress} className="w-full" />
                <p className="text-sm text-muted-foreground text-center">
                  Analyzing image... {progress}%
                </p>
              </div>
            )}

            {/* Tips */}
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <strong>Tips for best results:</strong> Use good lighting, keep the camera steady, 
                and capture the affected area clearly without shadows.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Results Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Analysis Results
            </CardTitle>
            <CardDescription>
              AI-powered skin condition analysis and recommendations
            </CardDescription>
          </CardHeader>
          <CardContent>
            {result ? (
              <div className="space-y-6">
                {/* Main Result */}
                <div className="text-center space-y-2">
                  <h3 className="text-2xl font-bold text-foreground" data-testid="analysis-condition">
                    {result.condition}
                  </h3>
                  <div className="flex items-center justify-center gap-2">
                    {getSeverityBadge(result.severity)}
                    <span className="text-sm text-muted-foreground">
                      Confidence: {result.confidence}%
                    </span>
                  </div>
                </div>

                {/* Recommendations */}
                <div>
                  <h4 className="font-semibold mb-3">Recommended Actions:</h4>
                  <ul className="space-y-2">
                    {result.recommendations.map((rec, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-health-success mt-0.5 flex-shrink-0" />
                        <span data-testid={`recommendation-${index}`}>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Find Dermatologist */}
                <div className="border-t pt-4">
                  <Link href="/hospital-finder">
                    <Button variant="outline" className="w-full" data-testid="button-find-dermatologist">
                      <MapPin className="mr-2 h-4 w-4" />
                      Find Dermatologist Near Me
                    </Button>
                  </Link>
                </div>

                {/* Disclaimer */}
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription className="text-xs">
                    {result.disclaimer}
                  </AlertDescription>
                </Alert>
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Camera className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>Upload an image to see analysis results</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}