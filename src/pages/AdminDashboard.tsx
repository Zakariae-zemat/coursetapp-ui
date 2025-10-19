import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/hooks/use-toast";
import { 
  Users, BookOpen, DollarSign, TrendingUp, 
  Search, MoreVertical, Check, X, Ban, Shield 
} from "lucide-react";
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer 
} from "recharts";

const AdminDashboard = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");

  // Mock data
  const stats = [
    { label: "Total Users", value: "12,543", change: "+12%", icon: Users },
    { label: "Total Courses", value: "1,284", change: "+8%", icon: BookOpen },
    { label: "Total Revenue", value: "$284,392", change: "+23%", icon: DollarSign },
    { label: "Active Sessions", value: "8,421", change: "+15%", icon: TrendingUp },
  ];

  const pendingCourses = [
    {
      id: 1,
      title: "Advanced Machine Learning Techniques",
      instructor: "Dr. Sarah Johnson",
      submittedDate: "2024-01-15",
      category: "Data Science",
      price: 149.99,
    },
    {
      id: 2,
      title: "Blockchain Development Masterclass",
      instructor: "Mike Chen",
      submittedDate: "2024-01-14",
      category: "Development",
      price: 199.99,
    },
    {
      id: 3,
      title: "Digital Marketing Strategy 2024",
      instructor: "Emily Rodriguez",
      submittedDate: "2024-01-13",
      category: "Marketing",
      price: 89.99,
    },
  ];

  const users = [
    { id: 1, name: "John Doe", email: "john@example.com", role: "student", status: "active", joinedDate: "2023-12-01" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", role: "teacher", status: "active", joinedDate: "2023-11-15" },
    { id: 3, name: "Bob Wilson", email: "bob@example.com", role: "student", status: "active", joinedDate: "2024-01-10" },
    { id: 4, name: "Alice Brown", email: "alice@example.com", role: "teacher", status: "suspended", joinedDate: "2023-10-20" },
  ];

  const handleApproveCourse = (courseId: number) => {
    toast({
      title: "Course Approved",
      description: "The course has been published and is now available to students.",
    });
  };

  const handleRejectCourse = (courseId: number) => {
    toast({
      title: "Course Rejected",
      description: "The instructor has been notified about the rejection.",
      variant: "destructive",
    });
  };

  const handleUserAction = (userId: number, action: string) => {
    const actions: Record<string, { title: string; description: string }> = {
      promote: { title: "User Promoted", description: "User has been promoted to teacher." },
      suspend: { title: "User Suspended", description: "User account has been suspended." },
      delete: { title: "User Deleted", description: "User account has been permanently deleted." },
    };
    
    toast({
      title: actions[action].title,
      description: actions[action].description,
      variant: action === "delete" ? "destructive" : "default",
    });
  };

  const getRoleColor = (role: string) => {
    if (role === "admin") return "default";
    if (role === "teacher") return "secondary";
    return "outline";
  };

  const getStatusBadge = (status: string) => {
    if (status === "active") return <Badge className="bg-success text-success-foreground">Active</Badge>;
    if (status === "suspended") return <Badge variant="destructive">Suspended</Badge>;
    return <Badge variant="outline">{status}</Badge>;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-hero py-12">
        <div className="container">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-12 w-12 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
              <Shield className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">
                Admin Dashboard
              </h1>
              <p className="text-lg text-primary-foreground/90">
                Manage platform users and content
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <stat.icon className="h-5 w-5 text-primary" />
                  </div>
                  <Badge variant="outline" className="text-success">
                    {stat.change}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList>
            <TabsTrigger value="pending">
              Pending Approvals ({pendingCourses.length})
            </TabsTrigger>
            <TabsTrigger value="users">
              User Management ({users.length})
            </TabsTrigger>
            <TabsTrigger value="analytics">
              Platform Analytics
            </TabsTrigger>
          </TabsList>

          {/* Pending Courses Tab */}
          <TabsContent value="pending">
            <Card>
              <CardHeader>
                <CardTitle>Pending Course Approvals</CardTitle>
                <CardDescription>
                  Review and approve courses submitted by instructors
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingCourses.map((course) => (
                    <div key={course.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 border rounded-lg gap-4">
                      <div className="flex-1">
                        <h3 className="font-semibold mb-1">{course.title}</h3>
                        <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
                          <span>by {course.instructor}</span>
                          <span>•</span>
                          <span>{course.category}</span>
                          <span>•</span>
                          <span>${course.price}</span>
                          <span>•</span>
                          <span>Submitted {course.submittedDate}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="default"
                          onClick={() => handleApproveCourse(course.id)}
                        >
                          <Check className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive"
                          onClick={() => handleRejectCourse(course.id)}
                        >
                          <X className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
                <CardDescription>
                  Manage platform users and their permissions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search users..."
                      className="pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>

                <div className="border rounded-lg">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Joined</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell className="font-medium">{user.name}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>
                            <Badge variant={getRoleColor(user.role)}>
                              {user.role}
                            </Badge>
                          </TableCell>
                          <TableCell>{getStatusBadge(user.status)}</TableCell>
                          <TableCell>{user.joinedDate}</TableCell>
                          <TableCell className="text-right">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="bg-popover">
                                <DropdownMenuItem onClick={() => handleUserAction(user.id, "promote")}>
                                  <Shield className="h-4 w-4 mr-2" />
                                  Promote to Teacher
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleUserAction(user.id, "suspend")}>
                                  <Ban className="h-4 w-4 mr-2" />
                                  Suspend Account
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  className="text-destructive"
                                  onClick={() => handleUserAction(user.id, "delete")}
                                >
                                  <X className="h-4 w-4 mr-2" />
                                  Delete Account
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics">
            <div className="grid gap-6">
              {/* User Growth Chart */}
              <Card>
                <CardHeader>
                  <CardTitle>User Growth Over Time</CardTitle>
                  <CardDescription>Monthly new user registrations</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={[
                      { month: 'Jul', users: 420 },
                      { month: 'Aug', users: 580 },
                      { month: 'Sep', users: 790 },
                      { month: 'Oct', users: 1240 },
                      { month: 'Nov', users: 1680 },
                      { month: 'Dec', users: 2100 },
                      { month: 'Jan', users: 2543 },
                    ]}>
                      <defs>
                        <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                      <XAxis dataKey="month" className="text-xs" />
                      <YAxis className="text-xs" />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))' }} />
                      <Area type="monotone" dataKey="users" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorUsers)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Revenue & Enrollments */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Monthly Revenue</CardTitle>
                    <CardDescription>Revenue trends over the last 6 months</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                      <LineChart data={[
                        { month: 'Aug', revenue: 28500 },
                        { month: 'Sep', revenue: 35200 },
                        { month: 'Oct', revenue: 42800 },
                        { month: 'Nov', revenue: 51300 },
                        { month: 'Dec', revenue: 63900 },
                        { month: 'Jan', revenue: 75400 },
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
                    <CardTitle>Course Enrollments by Category</CardTitle>
                    <CardDescription>Popular course categories</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                      <BarChart data={[
                        { category: 'Dev', count: 3420 },
                        { category: 'Design', count: 2150 },
                        { category: 'Business', count: 1890 },
                        { category: 'Marketing', count: 1650 },
                        { category: 'Data', count: 1320 },
                      ]}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis dataKey="category" className="text-xs" />
                        <YAxis className="text-xs" />
                        <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))' }} />
                        <Bar dataKey="count" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>

              {/* Revenue Distribution & Active Sessions */}
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Revenue Distribution</CardTitle>
                    <CardDescription>Revenue by course category</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Development', value: 125000 },
                            { name: 'Design', value: 75000 },
                            { name: 'Business', value: 48000 },
                            { name: 'Marketing', value: 36400 },
                          ]}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={80}
                          fill="hsl(var(--primary))"
                          dataKey="value"
                        >
                          {[
                            'hsl(var(--primary))',
                            'hsl(var(--secondary))',
                            'hsl(var(--accent))',
                            'hsl(var(--muted))',
                          ].map((color, index) => (
                            <Cell key={`cell-${index}`} fill={color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))' }}
                          formatter={(value: number) => `$${value.toLocaleString()}`}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Daily Active Users</CardTitle>
                    <CardDescription>Last 7 days activity</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={250}>
                      <AreaChart data={[
                        { day: 'Mon', users: 7200 },
                        { day: 'Tue', users: 7850 },
                        { day: 'Wed', users: 8100 },
                        { day: 'Thu', users: 7900 },
                        { day: 'Fri', users: 8400 },
                        { day: 'Sat', users: 6800 },
                        { day: 'Sun', users: 6200 },
                      ]}>
                        <defs>
                          <linearGradient id="colorDailyUsers" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.8}/>
                            <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                        <XAxis dataKey="day" className="text-xs" />
                        <YAxis className="text-xs" />
                        <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid hsl(var(--border))' }} />
                        <Area type="monotone" dataKey="users" stroke="hsl(var(--accent))" fillOpacity={1} fill="url(#colorDailyUsers)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;
