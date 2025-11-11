"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Users, TrendingUp, Brain, AlertTriangle, BookOpen, BarChart3, Activity } from "lucide-react"

interface Student {
  id: number
  name: string
  email: string
  created_at: string
}

interface DashboardData {
  student_count: number
  average_engagement: number
  recent_activity: Array<{
    name: string
    score: number
    timestamp: string
  }>
  at_risk_students: Array<{
    id: number
    name: string
    avg_score: number
  }>
}

interface EngagementAnalysis {
  student_id: number
  engagement_score: number
  sentiment_score: number
  patterns: string[]
  recommendations: string[]
}

export default function AIEngagementFacilitator() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
  const [students, setStudents] = useState<Student[]>([])
  const [selectedStudent, setSelectedStudent] = useState<number | null>(null)
  const [analysis, setAnalysis] = useState<EngagementAnalysis | null>(null)
  const [loading, setLoading] = useState(false)

  // Mock API base URL - replace with your FastAPI backend
  const API_BASE = "http://localhost:8000/api"

  useEffect(() => {
    fetchDashboardData()
    fetchStudents()
  }, [])

  const fetchDashboardData = async () => {
    try {
      // Mock data for demonstration
      setDashboardData({
        student_count: 156,
        average_engagement: 7.2,
        recent_activity: [
          { name: "Alice Johnson", score: 8.5, timestamp: "2024-01-15T10:30:00Z" },
          { name: "Bob Smith", score: 6.2, timestamp: "2024-01-15T09:45:00Z" },
          { name: "Carol Davis", score: 9.1, timestamp: "2024-01-15T09:15:00Z" },
        ],
        at_risk_students: [
          { id: 1, name: "David Wilson", avg_score: 3.2 },
          { id: 2, name: "Emma Brown", avg_score: 4.1 },
          { id: 3, name: "Frank Miller", avg_score: 2.8 },
        ],
      })
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
    }
  }

  const fetchStudents = async () => {
    try {
      // Mock data for demonstration
      setStudents([
        { id: 1, name: "David Wilson", email: "david@example.com", created_at: "2024-01-01T00:00:00Z" },
        { id: 2, name: "Emma Brown", email: "emma@example.com", created_at: "2024-01-02T00:00:00Z" },
        { id: 3, name: "Frank Miller", email: "frank@example.com", created_at: "2024-01-03T00:00:00Z" },
        { id: 4, name: "Alice Johnson", email: "alice@example.com", created_at: "2024-01-04T00:00:00Z" },
        { id: 5, name: "Bob Smith", email: "bob@example.com", created_at: "2024-01-05T00:00:00Z" },
      ])
    } catch (error) {
      console.error("Failed to fetch students:", error)
    }
  }

  const analyzeStudent = async (studentId: number) => {
    setLoading(true)
    try {
      // Mock analysis data for demonstration
      setAnalysis({
        student_id: studentId,
        engagement_score: 4.2,
        sentiment_score: -0.3,
        patterns: [
          "Low participation in discussions",
          "Delayed assignment submissions",
          "Minimal peer interactions",
          "Declining forum activity over time",
        ],
        recommendations: [
          "Schedule one-on-one check-in meeting",
          "Assign peer study buddy",
          "Provide additional learning resources",
          "Offer flexible deadline options",
          "Implement gamification elements",
        ],
      })
    } catch (error) {
      console.error("Failed to analyze student:", error)
    } finally {
      setLoading(false)
    }
  }

  const getEngagementColor = (score: number) => {
    if (score >= 7) return "text-green-600"
    if (score >= 5) return "text-yellow-600"
    return "text-red-600"
  }

  const getSentimentColor = (score: number) => {
    if (score > 0.2) return "text-green-600"
    if (score > -0.2) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">AI Engagement Facilitator</h1>
          <p className="text-lg text-gray-600">
            Intelligent student engagement analysis and personalized intervention system
          </p>
        </header>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="students" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Students
            </TabsTrigger>
            <TabsTrigger value="analysis" className="flex items-center gap-2">
              <Brain className="w-4 h-4" />
              AI Analysis
            </TabsTrigger>
            <TabsTrigger value="modules" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Learning Modules
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Students</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{dashboardData?.student_count || 0}</div>
                  <p className="text-xs text-muted-foreground">Active learners</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Avg Engagement</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{dashboardData?.average_engagement || 0}/10</div>
                  <Progress value={(dashboardData?.average_engagement || 0) * 10} className="mt-2" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">At Risk Students</CardTitle>
                  <AlertTriangle className="h-4 w-4 text-red-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">{dashboardData?.at_risk_students?.length || 0}</div>
                  <p className="text-xs text-muted-foreground">Need intervention</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Recent Activity
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dashboardData?.recent_activity?.map((activity, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{activity.name}</p>
                          <p className="text-sm text-gray-500">{new Date(activity.timestamp).toLocaleString()}</p>
                        </div>
                        <Badge className={getEngagementColor(activity.score)}>{activity.score.toFixed(1)}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                    Students Needing Attention
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {dashboardData?.at_risk_students?.map((student) => (
                      <div key={student.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{student.name}</p>
                          <p className="text-sm text-gray-500">Avg Score: {student.avg_score.toFixed(1)}/10</p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedStudent(student.id)
                            setActiveTab("analysis")
                            analyzeStudent(student.id)
                          }}
                        >
                          Analyze
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="students" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Student Management</CardTitle>
                <CardDescription>View and manage all students in the system</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {students.map((student) => (
                    <div key={student.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <h3 className="font-medium">{student.name}</h3>
                        <p className="text-sm text-gray-500">{student.email}</p>
                        <p className="text-xs text-gray-400">
                          Joined: {new Date(student.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setSelectedStudent(student.id)
                            setActiveTab("analysis")
                            analyzeStudent(student.id)
                          }}
                        >
                          <Brain className="w-4 h-4 mr-1" />
                          Analyze
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analysis" className="space-y-6">
            {!selectedStudent ? (
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <Brain className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium mb-2">Select a Student to Analyze</h3>
                    <p className="text-gray-500">
                      Choose a student from the dashboard or students tab to view AI-powered engagement analysis
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {loading ? (
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
                        <p>Analyzing student engagement patterns...</p>
                      </div>
                    </CardContent>
                  </Card>
                ) : analysis ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardHeader>
                          <CardTitle>Engagement Score</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className={`text-3xl font-bold ${getEngagementColor(analysis.engagement_score)}`}>
                            {analysis.engagement_score.toFixed(1)}/10
                          </div>
                          <Progress value={analysis.engagement_score * 10} className="mt-2" />
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle>Sentiment Analysis</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className={`text-3xl font-bold ${getSentimentColor(analysis.sentiment_score)}`}>
                            {analysis.sentiment_score > 0 ? "+" : ""}
                            {analysis.sentiment_score.toFixed(2)}
                          </div>
                          <p className="text-sm text-gray-500 mt-1">
                            {analysis.sentiment_score > 0.2
                              ? "Positive"
                              : analysis.sentiment_score > -0.2
                                ? "Neutral"
                                : "Negative"}
                          </p>
                        </CardContent>
                      </Card>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle>Behavioral Patterns</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {analysis.patterns.map((pattern, index) => (
                            <Alert key={index}>
                              <AlertDescription>{pattern}</AlertDescription>
                            </Alert>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>AI Recommendations</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {analysis.recommendations.map((recommendation, index) => (
                            <div key={index} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                              <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                {index + 1}
                              </div>
                              <p className="text-sm">{recommendation}</p>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </>
                ) : null}
              </div>
            )}
          </TabsContent>

          <TabsContent value="modules" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Interactive Learning Modules</CardTitle>
                <CardDescription>AI-powered adaptive learning content based on engagement patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {[
                    {
                      title: "Critical Thinking Workshop",
                      description: "Interactive exercises to improve analytical skills",
                      difficulty: 3,
                      engagement: 8.2,
                    },
                    {
                      title: "Collaborative Problem Solving",
                      description: "Team-based challenges with peer interaction",
                      difficulty: 2,
                      engagement: 7.8,
                    },
                    {
                      title: "Research Methodology",
                      description: "Hands-on research project with AI guidance",
                      difficulty: 4,
                      engagement: 6.9,
                    },
                    {
                      title: "Communication Skills",
                      description: "Interactive presentation and discussion module",
                      difficulty: 2,
                      engagement: 8.5,
                    },
                  ].map((module, index) => (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <CardTitle className="text-lg">{module.title}</CardTitle>
                        <CardDescription>{module.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-500">Difficulty:</span>
                            <div className="flex gap-1">
                              {[...Array(5)].map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-2 h-2 rounded-full ${
                                    i < module.difficulty ? "bg-blue-600" : "bg-gray-200"
                                  }`}
                                />
                              ))}
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-500">Avg Engagement:</span>
                            <Badge className={getEngagementColor(module.engagement)}>{module.engagement}/10</Badge>
                          </div>
                          <Button className="w-full" size="sm">
                            Launch Module
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
