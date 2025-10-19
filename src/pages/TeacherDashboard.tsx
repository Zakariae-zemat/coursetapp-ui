import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Plus, BookOpen, Users, DollarSign, TrendingUp, 
  Edit, Trash2, Eye, MoreVertical 
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer 
} from "recharts";

const TeacherDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  // Mock data
  const courses = [
    {
      id: 1,
      title: "Complete Web Development Bootcamp",
      status: "published",
      students: 15234,
      rating: 4.8,
      revenue: 135342.60,
      thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=300&h=200&fit=crop",
    },
    {
      id: 2,
      title: "Advanced JavaScript Patterns",
      status: "published",
      students: 8421,
      rating: 4.9,
      revenue: 63157.50,
      thumbnail: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=300&h=200&fit=crop",
    },
    {
      id: 3,
      title: "React Performance Optimization",
      status: "draft",
      students: 0,
      rating: 0,
      revenue: 0,
      thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=300&h=200&fit=crop",
    },
  ];

  const stats = [
    { label: "Total Courses", value: courses.length, icon: BookOpen, color: "text-primary" },
    { label: "Total Students", value: courses.reduce((acc, c) => acc + c.students, 0).toLocaleString(), icon: Users, color: "text-secondary" },
    { label: "Total Revenue", value: `$${courses.reduce((acc, c) => acc + c.revenue, 0).toLocaleString()}`, icon: DollarSign, color: "text-accent" },
    { label: "Avg. Rating", value: (courses.filter(c => c.rating > 0).reduce((acc, c) => acc + c.rating, 0) / courses.filter(c => c.rating > 0).length).toFixed(1), icon: TrendingUp, color: "text-success" },
  ];

  const handleDeleteCourse = (courseId: number) => {
    toast({
      title: "Course Deleted",
      description: "The course has been removed from your catalog.",
    });
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, { variant: "default" | "secondary" | "outline", label: string }> = {
      published: { variant: "default", label: "Published" },
      draft: { variant: "secondary", label: "Draft" },
      pending: { variant: "outline", label: "Pending Review" },
    };
    return variants[status] || variants.draft;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-hero py-12">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
                Instructor Dashboard
              </h1>
              <p className="text-lg text-primary-foreground/90">
                Manage your courses and track performance
              </p>
            </div>
            <Button variant="secondary" size="lg" onClick={() => navigate("/teacher/create-course")}>
              <Plus className="mr-2 h-5 w-5" />
              Create New Course
            </Button>
          </div>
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
                  <div className={`h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Analytics Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle>Revenue Trend</CardTitle>
              <CardDescription>Monthly revenue over the last 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={[
                  { month: 'Aug', revenue: 18500 },
                  { month: 'Sep', revenue: 22100 },
                  { month: 'Oct', revenue: 28400 },
                  { month: 'Nov', revenue: 35200 },
                  { month: 'Dec', revenue: 42800 },
                  { month: 'Jan', revenue: 51300 },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))' }}
                    formatter={(value: number) => `$${value.toLocaleString()}`}
                  />
                  <Line type="monotone" dataKey="revenue" stroke="hsl(var(--accent))" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Student Enrollment Growth</CardTitle>
              <CardDescription>New enrollments per month</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={[
                  { month: 'Aug', students: 1200 },
                  { month: 'Sep', students: 1580 },
                  { month: 'Oct', students: 2100 },
                  { month: 'Nov', students: 2650 },
                  { month: 'Dec', students: 3200 },
                  { month: 'Jan', students: 3890 },
                ]}>
                  <defs>
                    <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))' }} />
                  <Area type="monotone" dataKey="students" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorStudents)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Course Performance</CardTitle>
              <CardDescription>Enrollments by course</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={[
                  { course: 'Web Dev', enrollments: 15234 },
                  { course: 'JS Patterns', enrollments: 8421 },
                  { course: 'React Opt.', enrollments: 0 },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="course" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))' }} />
                  <Bar dataKey="enrollments" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Student Engagement</CardTitle>
              <CardDescription>Average completion rate by course</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={[
                      { name: 'Completed', value: 45 },
                      { name: 'In Progress', value: 35 },
                      { name: 'Not Started', value: 20 },
                    ]}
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

        {/* Courses Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList>
            <TabsTrigger value="all">All Courses ({courses.length})</TabsTrigger>
            <TabsTrigger value="published">
              Published ({courses.filter(c => c.status === "published").length})
            </TabsTrigger>
            <TabsTrigger value="drafts">
              Drafts ({courses.filter(c => c.status === "draft").length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-6">
            <div className="space-y-4">
              {courses.map((course) => (
                <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="flex flex-col md:flex-row">
                    <div className="relative w-full md:w-64 h-48 md:h-auto bg-muted flex-shrink-0">
                      <img 
                        src={course.thumbnail} 
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-xl font-bold">{course.title}</h3>
                            <Badge variant={getStatusBadge(course.status).variant}>
                              {getStatusBadge(course.status).label}
                            </Badge>
                          </div>
                        </div>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="h-5 w-5" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="bg-popover">
                            <DropdownMenuItem onClick={() => navigate(`/courses/${course.id}`)}>
                              <Eye className="h-4 w-4 mr-2" />
                              View Course
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => navigate(`/teacher/edit-course/${course.id}`)}>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit Course
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              className="text-destructive"
                              onClick={() => handleDeleteCourse(course.id)}
                            >
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete Course
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Students</p>
                          <p className="text-lg font-semibold">{course.students.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Rating</p>
                          <p className="text-lg font-semibold">
                            {course.rating > 0 ? `⭐ ${course.rating}` : "N/A"}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Revenue</p>
                          <p className="text-lg font-semibold">
                            ${course.revenue.toLocaleString()}
                          </p>
                        </div>
                        <div className="flex items-end">
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => navigate(`/teacher/course-analytics/${course.id}`)}
                          >
                            <TrendingUp className="h-4 w-4 mr-2" />
                            Analytics
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="published" className="mt-6">
            <div className="space-y-4">
              {courses.filter(c => c.status === "published").map((course) => (
                <Card key={course.id} className="p-6">
                  <h3 className="font-bold mb-2">{course.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {course.students.toLocaleString()} students • ⭐ {course.rating}
                  </p>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="drafts" className="mt-6">
            <div className="space-y-4">
              {courses.filter(c => c.status === "draft").map((course) => (
                <Card key={course.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold mb-2">{course.title}</h3>
                      <Badge variant="secondary">Draft</Badge>
                    </div>
                    <Button onClick={() => navigate(`/teacher/edit-course/${course.id}`)}>
                      Continue Editing
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default TeacherDashboard;
