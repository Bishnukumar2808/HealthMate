import { useState } from "react";
import { Calendar, TrendingUp, Heart, Activity, AlertCircle, CheckCircle, Clock, BarChart3 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

// Mock health data
const healthMetrics = {
  healthScore: 85,
  weeklyChange: +5,
  lastCheckup: "3 days ago",
  nextAppointment: "Nov 15, 2024"
};

const chartData = [
  { date: "Mon", score: 78, symptoms: 2, mood: 7 },
  { date: "Tue", score: 82, symptoms: 1, mood: 8 },
  { date: "Wed", score: 85, symptoms: 0, mood: 8 },
  { date: "Thu", score: 80, symptoms: 1, mood: 7 },
  { date: "Fri", score: 87, symptoms: 0, mood: 9 },
  { date: "Sat", score: 89, symptoms: 0, mood: 9 },
  { date: "Sun", score: 85, symptoms: 1, mood: 8 }
];

const symptomData = [
  { name: "Headache", count: 3 },
  { name: "Fatigue", count: 2 },
  { name: "Cough", count: 1 },
  { name: "Fever", count: 1 }
];

const pieData = [
  { name: "Excellent", value: 45, color: "#10b981" },
  { name: "Good", value: 35, color: "#3b82f6" },
  { name: "Fair", value: 15, color: "#f59e0b" },
  { name: "Poor", value: 5, color: "#ef4444" }
];

const recentActivities = [
  {
    id: "1",
    type: "skin-analysis",
    title: "Skin Analysis Completed",
    description: "Analyzed mole on left arm - Low risk",
    timestamp: "2 hours ago",
    status: "completed"
  },
  {
    id: "2",
    type: "symptom-check",
    title: "Symptom Check",
    description: "Reported headache symptoms",
    timestamp: "1 day ago",
    status: "completed"
  },
  {
    id: "3",
    type: "hospital-search",
    title: "Hospital Search",
    description: "Found 5 nearby hospitals",
    timestamp: "2 days ago",
    status: "completed"
  },
  {
    id: "4",
    type: "report-upload",
    title: "Medical Report Uploaded",
    description: "Blood test results analyzed",
    timestamp: "3 days ago",
    status: "completed"
  }
];

const insights = [
  {
    title: "Health Trend Improving",
    description: "Your health score has increased by 5 points this week. Keep up the good work!",
    type: "positive",
    action: "Continue current routine"
  },
  {
    title: "Regular Check-ups",
    description: "You haven't had a professional check-up in 6 months. Consider scheduling one.",
    type: "reminder",
    action: "Schedule appointment"
  },
  {
    title: "Symptom Pattern",
    description: "You've reported headaches 3 times this week. Consider tracking triggers.",
    type: "warning",
    action: "Monitor symptoms"
  }
];

export function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "skin-analysis": return <Heart className="h-4 w-4" />;
      case "symptom-check": return <Activity className="h-4 w-4" />;
      case "hospital-search": return <Calendar className="h-4 w-4" />;
      case "report-upload": return <BarChart3 className="h-4 w-4" />;
      default: return <CheckCircle className="h-4 w-4" />;
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "positive": return <CheckCircle className="h-5 w-5 text-health-success" />;
      case "warning": return <AlertCircle className="h-5 w-5 text-health-warning" />;
      case "reminder": return <Clock className="h-5 w-5 text-primary" />;
      default: return <CheckCircle className="h-5 w-5" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
          Health Dashboard
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Track your health metrics, view trends, and get personalized insights
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card className="subtle-glass-card border border-border/40">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Health Score</p>
                <p className="text-3xl font-bold text-foreground" data-testid="health-score">
                  {healthMetrics.healthScore}
                </p>
                <div className="flex items-center gap-1 text-sm">
                  <TrendingUp className="h-4 w-4 text-health-success" />
                  <span className="text-health-success">+{healthMetrics.weeklyChange}</span>
                  <span className="text-muted-foreground">this week</span>
                </div>
              </div>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <Heart className="h-8 w-8 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="subtle-glass-card border border-border/40">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Last Checkup</p>
                <p className="text-xl font-bold text-foreground">
                  {healthMetrics.lastCheckup}
                </p>
              </div>
              <Calendar className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="subtle-glass-card border border-border/40">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Next Appointment</p>
                <p className="text-lg font-bold text-foreground">
                  {healthMetrics.nextAppointment}
                </p>
              </div>
              <Clock className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card className="subtle-glass-card border border-border/40">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Health Checks</p>
                <p className="text-3xl font-bold text-foreground">
                  12
                </p>
                <p className="text-sm text-muted-foreground">this month</p>
              </div>
              <Activity className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="analysis">Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Weekly Health Score</CardTitle>
                <CardDescription>Your health score trend over the past week</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.15}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-10" />
                    <XAxis dataKey="date" stroke="currentColor" className="opacity-70 text-xs" />
                    <YAxis stroke="currentColor" className="opacity-70 text-xs" />
                    <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border) / 0.4)', borderRadius: '8px' }} />
                    <Area type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={2.5} fill="url(#scoreGrad)" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Health Status Distribution</CardTitle>
                <CardDescription>Overall health status breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Symptom Frequency</CardTitle>
              <CardDescription>Most reported symptoms this month</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={symptomData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-10" />
                  <XAxis dataKey="name" stroke="currentColor" className="opacity-70 text-xs" />
                  <YAxis stroke="currentColor" className="opacity-70 text-xs" />
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border) / 0.4)', borderRadius: '8px' }} />
                  <Bar dataKey="count" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Mood vs Health Score</CardTitle>
              <CardDescription>Correlation between mood and health metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="opacity-10" />
                  <XAxis dataKey="date" stroke="currentColor" className="opacity-70 text-xs" />
                  <YAxis stroke="currentColor" className="opacity-70 text-xs" />
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border) / 0.4)', borderRadius: '8px' }} />
                  <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={2.5} name="Health Score" dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="mood" stroke="hsl(var(--chart-1))" strokeWidth={2.5} name="Mood (1-10)" dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest health checks and activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm" data-testid={`activity-title-${activity.id}`}>
                      {activity.title}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {activity.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {activity.timestamp}
                    </p>
                  </div>
                  <CheckCircle className="h-4 w-4 text-health-success flex-shrink-0" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Insights */}
        <Card>
          <CardHeader>
            <CardTitle>AI Health Insights</CardTitle>
            <CardDescription>Personalized recommendations based on your data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {insights.map((insight, index) => (
                <div key={index} className="p-4 rounded-lg border">
                  <div className="flex items-start gap-3">
                    {getInsightIcon(insight.type)}
                    <div className="flex-1">
                      <h4 className="font-medium text-sm mb-1" data-testid={`insight-title-${index}`}>
                        {insight.title}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        {insight.description}
                      </p>
                      <Button variant="outline" size="sm">
                        {insight.action}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}