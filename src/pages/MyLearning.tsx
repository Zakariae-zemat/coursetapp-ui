import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Clock, Award, PlayCircle, CheckCircle2 } from "lucide-react";

const MyLearning = () => {
  const navigate = useNavigate();

  const courses = [
    {
      id: 1,
      title: "Complete Web Development Bootcamp",
      instructor: "Dr. Angela Yu",
      progress: 45,
      totalVideos: 120,
      completedVideos: 54,
      totalDuration: "42h 30m",
      lastWatched: "Introduction to React Hooks",
      thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=300&h=200&fit=crop",
    },
    {
      id: 2,
      title: "UI/UX Design Masterclass",
      instructor: "Sarah Design",
      progress: 78,
      totalVideos: 65,
      completedVideos: 51,
      totalDuration: "28h 15m",
      lastWatched: "Designing Mobile Interfaces",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop",
    },
  ];

  const completedCourses = [
    {
      id: 4,
      title: "Photography Fundamentals",
      instructor: "David Martinez",
      completedDate: "Jan 15, 2024",
      totalDuration: "18h 45m",
      certificate: true,
      thumbnail: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=300&h=200&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero py-12">
        <div className="container">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="h-8 w-8 text-primary-foreground" />
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">
              My Learning
            </h1>
          </div>
          <p className="text-lg text-primary-foreground/90">
            Continue your learning journey
          </p>
        </div>
      </div>

      <div className="container py-8">
        <Tabs defaultValue="inprogress" className="w-full">
          <TabsList>
            <TabsTrigger value="inprogress">
              <Clock className="h-4 w-4 mr-2" />
              In Progress ({courses.length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Completed ({completedCourses.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="inprogress" className="mt-6">
            <div className="space-y-6">
              {courses.map((course) => (
                <Card key={course.id} className="overflow-hidden">
                  <div className="grid md:grid-cols-[300px_1fr] gap-0">
                    <div className="relative h-48 md:h-auto overflow-hidden bg-muted">
                      <img 
                        src={course.thumbnail} 
                        alt={course.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-2xl font-bold mb-1">{course.title}</h3>
                          <p className="text-muted-foreground">by {course.instructor}</p>
                        </div>
                        <Button onClick={() => navigate(`/courses/${course.id}`)}>
                          <PlayCircle className="mr-2 h-4 w-4" />
                          Continue
                        </Button>
                      </div>

                      <div className="space-y-4 mt-6">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="text-muted-foreground">
                              {course.completedVideos} of {course.totalVideos} videos completed
                            </span>
                            <span className="font-semibold">{course.progress}%</span>
                          </div>
                          <Progress value={course.progress} className="h-2" />
                        </div>

                        <div className="flex items-center gap-6 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" />
                            <span>{course.totalDuration} total</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <PlayCircle className="h-4 w-4" />
                            <span>Last: {course.lastWatched}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {completedCourses.map((course) => (
                <Card key={course.id} className="overflow-hidden">
                  <div className="relative h-40 overflow-hidden bg-muted">
                    <img 
                      src={course.thumbnail} 
                      alt={course.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 right-3 bg-success text-success-foreground px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                      <CheckCircle2 className="h-4 w-4" />
                      Completed
                    </div>
                  </div>
                  
                  <CardHeader>
                    <CardTitle className="line-clamp-2">{course.title}</CardTitle>
                    <CardDescription>by {course.instructor}</CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="text-sm text-muted-foreground space-y-1">
                      <div>Completed: {course.completedDate}</div>
                      <div>Duration: {course.totalDuration}</div>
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
                        <Button className="flex-1">
                          <Award className="mr-2 h-4 w-4" />
                          Certificate
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MyLearning;
