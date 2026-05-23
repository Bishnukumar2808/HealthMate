import { useState, useRef } from "react";
import { Upload, FileText, Image, Download, Loader2, CheckCircle, AlertTriangle, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface UploadedFile {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadDate: Date;
  status: "uploading" | "analyzing" | "completed" | "error";
  progress: number;
  analysis?: AnalysisResult;
}

interface AnalysisResult {
  summary: string;
  keyFindings: string[];
  parameters: Parameter[];
  recommendations: string[];
  riskLevel: "low" | "medium" | "high";
}

interface Parameter {
  name: string;
  value: string;
  unit: string;
  status: "normal" | "high" | "low" | "critical";
  range: string;
}

// Mock analysis results
const mockAnalysis: AnalysisResult = {
  summary: "Blood test results show overall good health with some parameters requiring attention.",
  keyFindings: [
    "Cholesterol levels slightly elevated",
    "Vitamin D deficiency detected",
    "All other parameters within normal range"
  ],
  parameters: [
    {
      name: "Total Cholesterol",
      value: "220",
      unit: "mg/dL",
      status: "high",
      range: "<200"
    },
    {
      name: "HDL Cholesterol",
      value: "55",
      unit: "mg/dL",
      status: "normal",
      range: ">40"
    },
    {
      name: "LDL Cholesterol",
      value: "150",
      unit: "mg/dL",
      status: "high",
      range: "<100"
    },
    {
      name: "Vitamin D",
      value: "18",
      unit: "ng/mL",
      status: "low",
      range: "30-100"
    },
    {
      name: "Blood Glucose",
      value: "95",
      unit: "mg/dL",
      status: "normal",
      range: "70-100"
    }
  ],
  recommendations: [
    "Consider dietary changes to reduce cholesterol intake",
    "Increase vitamin D supplementation",
    "Regular exercise recommended",
    "Follow up with healthcare provider in 3 months"
  ],
  riskLevel: "medium"
};

export function MedicalReports() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (files: FileList) => {
    Array.from(files).forEach((file) => {
      const newFile: UploadedFile = {
        id: Date.now().toString() + Math.random(),
        name: file.name,
        type: file.type,
        size: formatFileSize(file.size),
        uploadDate: new Date(),
        status: "uploading",
        progress: 0
      };

      setUploadedFiles(prev => [...prev, newFile]);
      simulateUploadAndAnalysis(newFile.id);
    });
  };

  const simulateUploadAndAnalysis = async (fileId: string) => {
    // Simulate upload progress
    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setUploadedFiles(prev => prev.map(file => 
        file.id === fileId ? { ...file, progress } : file
      ));
    }

    // Change to analyzing
    setUploadedFiles(prev => prev.map(file => 
      file.id === fileId ? { ...file, status: "analyzing", progress: 0 } : file
    ));

    // Simulate analysis progress
    for (let progress = 0; progress <= 100; progress += 20) {
      await new Promise(resolve => setTimeout(resolve, 300));
      setUploadedFiles(prev => prev.map(file => 
        file.id === fileId ? { ...file, progress } : file
      ));
    }

    // Complete analysis
    setUploadedFiles(prev => prev.map(file => 
      file.id === fileId ? { 
        ...file, 
        status: "completed", 
        progress: 100,
        analysis: mockAnalysis 
      } : file
    ));

    console.log('File analysis completed', fileId);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelect(e.dataTransfer.files);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileSelect(e.target.files);
    }
  };

  const getFileIcon = (type: string) => {
    if (type.includes('image')) return <Image className="h-6 w-6" />;
    return <FileText className="h-6 w-6" />;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal": return "text-health-success";
      case "high": case "low": return "text-health-warning";
      case "critical": return "text-health-critical";
      default: return "text-muted-foreground";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "normal": return <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Normal</Badge>;
      case "high": return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">High</Badge>;
      case "low": return <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">Low</Badge>;
      case "critical": return <Badge variant="destructive">Critical</Badge>;
      default: return null;
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case "low": return <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Low Risk</Badge>;
      case "medium": return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">Medium Risk</Badge>;
      case "high": return <Badge variant="destructive">High Risk</Badge>;
      default: return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Medical Report Analyzer
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Upload your medical reports for AI-powered analysis and personalized health insights
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Upload Medical Reports
              </CardTitle>
              <CardDescription>
                Supported formats: PDF, JPG, PNG, DOC, DOCX
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors cursor-pointer ${
                  dragActive 
                    ? "border-primary bg-primary/5" 
                    : "border-muted-foreground/25 hover:border-muted-foreground/50"
                }`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onClick={() => fileInputRef.current?.click()}
                data-testid="upload-area"
              >
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-medium mb-2">Drop files here</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  or click to browse files
                </p>
                <Button variant="outline">
                  Choose Files
                </Button>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                onChange={handleFileInputChange}
                className="hidden"
                data-testid="file-input"
              />

              <Alert className="mt-4">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription className="text-xs">
                  <strong>Privacy Notice:</strong> Your medical data is processed securely and not stored permanently. 
                  This analysis is for informational purposes only.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* File List */}
          {uploadedFiles.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Uploaded Files</CardTitle>
                <CardDescription>
                  {uploadedFiles.length} file{uploadedFiles.length !== 1 ? 's' : ''} uploaded
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {uploadedFiles.map((file) => (
                    <div key={file.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="text-muted-foreground">
                        {getFileIcon(file.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium truncate" data-testid={`file-name-${file.id}`}>
                          {file.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {file.size} • {file.uploadDate.toLocaleDateString()}
                        </p>
                        {(file.status === "uploading" || file.status === "analyzing") && (
                          <div className="mt-2">
                            <Progress value={file.progress} className="h-2" />
                            <p className="text-xs text-muted-foreground mt-1">
                              {file.status === "uploading" ? "Uploading" : "Analyzing"}... {file.progress}%
                            </p>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {file.status === "uploading" && <Loader2 className="h-4 w-4 animate-spin" />}
                        {file.status === "analyzing" && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
                        {file.status === "completed" && <CheckCircle className="h-4 w-4 text-health-success" />}
                        {file.status === "error" && <AlertTriangle className="h-4 w-4 text-health-critical" />}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Analysis Results */}
        <div className="space-y-6">
          {uploadedFiles.find(file => file.status === "completed" && file.analysis) ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-health-success" />
                  Analysis Results
                </CardTitle>
                <CardDescription>
                  AI-powered analysis of your medical reports
                </CardDescription>
              </CardHeader>
              <CardContent>
                {(() => {
                  const completedFile = uploadedFiles.find(file => file.status === "completed" && file.analysis);
                  const analysis = completedFile?.analysis;
                  
                  if (!analysis) return null;

                  return (
                    <Tabs defaultValue="summary" className="w-full">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="summary">Summary</TabsTrigger>
                        <TabsTrigger value="parameters">Parameters</TabsTrigger>
                        <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="summary" className="space-y-4">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <h3 className="font-semibold">Overall Assessment</h3>
                            {getRiskBadge(analysis.riskLevel)}
                          </div>
                          
                          <p className="text-sm text-muted-foreground" data-testid="analysis-summary">
                            {analysis.summary}
                          </p>
                          
                          <div>
                            <h4 className="font-medium mb-2">Key Findings</h4>
                            <ul className="space-y-1">
                              {analysis.keyFindings.map((finding, index) => (
                                <li key={index} className="flex items-start gap-2 text-sm">
                                  <CheckCircle className="h-4 w-4 text-health-success mt-0.5 flex-shrink-0" />
                                  <span data-testid={`finding-${index}`}>{finding}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="parameters" className="space-y-4">
                        <div className="space-y-3">
                          {analysis.parameters.map((param, index) => (
                            <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                              <div>
                                <p className="font-medium" data-testid={`param-name-${index}`}>
                                  {param.name}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                  Normal range: {param.range}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className={`font-bold ${getStatusColor(param.status)}`} data-testid={`param-value-${index}`}>
                                  {param.value} {param.unit}
                                </p>
                                {getStatusBadge(param.status)}
                              </div>
                            </div>
                          ))}
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="recommendations" className="space-y-4">
                        <div>
                          <h4 className="font-medium mb-3">Recommended Actions</h4>
                          <ul className="space-y-2">
                            {analysis.recommendations.map((rec, index) => (
                              <li key={index} className="flex items-start gap-2 text-sm">
                                <CheckCircle className="h-4 w-4 text-health-success mt-0.5 flex-shrink-0" />
                                <span data-testid={`recommendation-${index}`}>{rec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <Alert>
                          <AlertTriangle className="h-4 w-4" />
                          <AlertDescription className="text-xs">
                            These recommendations are generated by AI and should not replace professional medical advice. 
                            Always consult with your healthcare provider.
                          </AlertDescription>
                        </Alert>
                      </TabsContent>
                    </Tabs>
                  );
                })()}
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Eye className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <p className="text-muted-foreground">
                  Upload a medical report to see AI analysis results
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}