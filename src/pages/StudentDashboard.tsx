import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Clock, Trophy, TrendingUp, PlayCircle, Flame, Target, Calendar, Map } from "lucide-react";
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer 
} from "recharts";

const StudentDashboard = () => {
  const navigate = useNavigate();

  // Mock data
  const enrolledCourses = [
    {
      id: 1,
      title: "Complete Web Development Bootcamp",
      instructor: "Dr. Angela Yu",
      progress: 45,
      totalLessons: 120,
      completedLessons: 54,
      lastAccessed: "2 hours ago",
      thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=300&h=200&fit=crop",
    },
    {
      id: 2,
      title: "UI/UX Design Masterclass",
      instructor: "Sarah Design",
      progress: 78,
      totalLessons: 65,
      completedLessons: 51,
      lastAccessed: "1 day ago",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop",
    },
    {
      id: 3,
      title: "Mobile App Development with React Native",
      instructor: "Emily Chen",
      progress: 23,
      totalLessons: 95,
      completedLessons: 22,
      lastAccessed: "3 days ago",
      thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=200&fit=crop",
    },
  ];

  const completedCourses = [
    {
      id: 4,
      title: "Photography Fundamentals",
      instructor: "David Martinez",
      completedDate: "Jan 15, 2024",
      certificate: true,
      thumbnail: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=300&h=200&fit=crop",
    },
  ];

  const stats = [
    { label: "Enrolled Courses", value: enrolledCourses.length, icon: BookOpen, color: "text-primary" },
    { label: "Completed", value: completedCourses.length, icon: Trophy, color: "text-success" },
    { label: "Learning Hours", value: "142", icon: Clock, color: "text-accent" },
    { label: "Learning Streak", value: "12 days", icon: Flame, color: "text-orange-500" },
  ];

  const weeklyActivity = [
    { day: 'Mon', hours: 2.5 },
    { day: 'Tue', hours: 3.2 },
    { day: 'Wed', hours: 1.8 },
    { day: 'Thu', hours: 4.1 },
    { day: 'Fri', hours: 2.9 },
    { day: 'Sat', hours: 5.3 },
    { day: 'Sun', hours: 3.7 },
  ];

  const progressDistribution = [
    { name: 'Completed', value: 25 },
    { name: 'In Progress', value: 45 },
    { name: 'Not Started', value: 30 },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-hero py-12">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
            My Learning Dashboard
          </h1>
          <p className="text-lg text-primary-foreground/90">
            Track your progress and continue learning
          </p>
        </div>
      </div>

      <div className="container py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Activity Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Weekly Learning Activity
              </CardTitle>
              <CardDescription>Hours spent learning this week</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={weeklyActivity}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="day" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))' }}
                    formatter={(value: number) => `${value} hours`}
                  />
                  <Bar dataKey="hours" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Course Progress Distribution
              </CardTitle>
              <CardDescription>Your overall learning progress</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={progressDistribution}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="hsl(var(--primary))"
                    dataKey="value"
                  >
                    {['hsl(var(--success))', 'hsl(var(--primary))', 'hsl(var(--muted))'].map((color, index) => (
                      <Cell key={`cell-${index}`} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))' }} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Personalized Roadmaps */}
        <Card className="mb-8">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Map className="h-5 w-5" />
                  My Learning Roadmaps
                </CardTitle>
                <CardDescription>Create personalized learning paths for your goals</CardDescription>
              </div>
              <Button onClick={() => navigate("/student/create-roadmap")}>
                <Target className="h-4 w-4 mr-2" />
                Create Roadmap
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="border-primary/50">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg">Machine Learning Path</CardTitle>
                  <CardDescription className="text-sm">5 courses • 40% complete</CardDescription>
                </CardHeader>
                <CardContent>
                  <Progress value={40} className="mb-3" />
                  <Button variant="outline" size="sm" className="w-full" onClick={() => navigate("/student/roadmaps")}>
                    Continue Learning
                  </Button>
                </CardContent>
              </Card>
              
              <div className="border-2 border-dashed border-muted-foreground/30 rounded-lg flex items-center justify-center p-6 cursor-pointer hover:border-primary/50 hover:bg-muted/30 transition-colors" onClick={() => navigate("/student/create-roadmap")}>
                <div className="text-center">
                  <Target className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground">Create a new roadmap</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Courses Tabs */}
        <Tabs defaultValue="inprogress" className="w-full">
          <TabsList>
            <TabsTrigger value="inprogress">In Progress ({enrolledCourses.length})</TabsTrigger>
            <TabsTrigger value="completed">Completed ({completedCourses.length})</TabsTrigger>
            <TabsTrigger value="wishlist">Wishlist (0)</TabsTrigger>
          </TabsList>

          <TabsContent value="inprogress" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {enrolledCourses.map((course) => (
                <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative h-40 overflow-hidden bg-muted">
                    <img 
                      src={course.thumbnail} 
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-black/60 text-white">
                        {course.progress}% Complete
                      </Badge>
                    </div>
                  </div>
                  
                  <CardHeader>
                    <CardTitle className="line-clamp-2">{course.title}</CardTitle>
                    <CardDescription>by {course.instructor}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm text-muted-foreground mb-2">
                        <span>{course.completedLessons} of {course.totalLessons} lessons</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>

                    <div className="text-sm text-muted-foreground">
                      Last accessed {course.lastAccessed}
                    </div>

                    <Button 
                      className="w-full" 
                      onClick={() => navigate(`/courses/${course.id}`)}
                    >
                      <PlayCircle className="mr-2 h-4 w-4" />
                      Continue Learning
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {completedCourses.map((course) => (
                <Card key={course.id} className="overflow-hidden">
                  <div className="relative h-40 overflow-hidden bg-muted">
                    <img 
                      src={course.thumbnail} 
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge className="bg-success text-success-foreground">
                        <Trophy className="h-3 w-3 mr-1" />
                        Completed
                      </Badge>
                    </div>
                  </div>
                  
                  <CardHeader>
                    <CardTitle className="line-clamp-2">{course.title}</CardTitle>
                    <CardDescription>by {course.instructor}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="text-sm text-muted-foreground">
                      Completed on {course.completedDate}
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => navigate(`/courses/${course.id}`)}
                      >
                        Review
                      </Button>
                      {course.certificate && (
                        <Button variant="default" className="flex-1">
                          Certificate
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="wishlist" className="mt-6">
            <div className="text-center py-12">
              <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
              <p className="text-lg text-muted-foreground mb-4">
                Your wishlist is empty
              </p>
              <Button onClick={() => navigate("/courses")}>
                Browse Courses
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default StudentDashboard;
