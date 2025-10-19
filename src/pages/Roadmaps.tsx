import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Map, CheckCircle2, Clock, Lock, PlayCircle, Plus } from "lucide-react";

const Roadmaps = () => {
  const navigate = useNavigate();
  const roadmaps = [
    {
      id: 1,
      title: "Full Stack Developer",
      description: "Complete path from beginner to professional full stack developer",
      duration: "12 months",
      courses: 8,
      completedCourses: 3,
      progress: 37,
      level: "Beginner to Advanced",
      thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=250&fit=crop",
      steps: [
        { id: 1, title: "HTML & CSS Basics", status: "completed" },
        { id: 2, title: "JavaScript Fundamentals", status: "completed" },
        { id: 3, title: "React Development", status: "in-progress" },
        { id: 4, title: "Node.js & Express", status: "locked" },
        { id: 5, title: "Databases & SQL", status: "locked" },
        { id: 6, title: "REST APIs", status: "locked" },
        { id: 7, title: "Authentication & Security", status: "locked" },
        { id: 8, title: "Deployment & DevOps", status: "locked" },
      ],
    },
    {
      id: 2,
      title: "UI/UX Designer",
      description: "Master user interface and experience design principles",
      duration: "8 months",
      courses: 6,
      completedCourses: 0,
      progress: 0,
      level: "Beginner to Intermediate",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop",
      steps: [
        { id: 1, title: "Design Fundamentals", status: "in-progress" },
        { id: 2, title: "Figma Mastery", status: "locked" },
        { id: 3, title: "User Research", status: "locked" },
        { id: 4, title: "Wireframing & Prototyping", status: "locked" },
        { id: 5, title: "Visual Design", status: "locked" },
        { id: 6, title: "Portfolio Building", status: "locked" },
      ],
    },
    {
      id: 3,
      title: "Data Scientist",
      description: "Learn data analysis, machine learning, and AI",
      duration: "10 months",
      courses: 7,
      completedCourses: 0,
      progress: 0,
      level: "Intermediate to Advanced",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop",
      steps: [
        { id: 1, title: "Python Programming", status: "in-progress" },
        { id: 2, title: "Statistics & Probability", status: "locked" },
        { id: 3, title: "Data Analysis with Pandas", status: "locked" },
        { id: 4, title: "Data Visualization", status: "locked" },
        { id: 5, title: "Machine Learning", status: "locked" },
        { id: 6, title: "Deep Learning", status: "locked" },
        { id: 7, title: "Real-world Projects", status: "locked" },
      ],
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="h-5 w-5 text-success" />;
      case "in-progress":
        return <PlayCircle className="h-5 w-5 text-primary" />;
      case "locked":
        return <Lock className="h-5 w-5 text-muted-foreground" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-success text-success-foreground">Completed</Badge>;
      case "in-progress":
        return <Badge>In Progress</Badge>;
      case "locked":
        return <Badge variant="secondary">Locked</Badge>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero py-12">
        <div className="container">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Map className="h-8 w-8 text-primary-foreground" />
                <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">
                  Learning Roadmaps
                </h1>
              </div>
              <p className="text-lg text-primary-foreground/90">
                Structured learning paths to achieve your career goals
              </p>
            </div>
            <Button variant="secondary" size="lg" onClick={() => navigate("/student/create-roadmap")}>
              <Plus className="mr-2 h-5 w-5" />
              Create Custom Roadmap
            </Button>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <div className="space-y-8">
          {roadmaps.map((roadmap) => (
            <Card key={roadmap.id} className="overflow-hidden">
              <div className="grid md:grid-cols-[300px_1fr] gap-0">
                <div className="relative h-48 md:h-auto overflow-hidden bg-muted">
                  <img 
                    src={roadmap.thumbnail} 
                    alt={roadmap.title}
                    className="w-full h-full object-cover"
                  />
                  {roadmap.progress > 0 && (
                    <div className="absolute top-3 right-3 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {roadmap.progress}% Complete
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">{roadmap.title}</h2>
                      <p className="text-muted-foreground mb-3">{roadmap.description}</p>
                      <div className="flex flex-wrap gap-3 text-sm">
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>{roadmap.duration}</span>
                        </div>
                        <Badge variant="outline">{roadmap.level}</Badge>
                        <span className="text-muted-foreground">
                          {roadmap.completedCourses}/{roadmap.courses} courses completed
                        </span>
                      </div>
                    </div>
                  </div>

                  {roadmap.progress > 0 && (
                    <div className="mb-4">
                      <Progress value={roadmap.progress} className="h-2" />
                    </div>
                  )}

                  {/* Roadmap Steps */}
                  <div className="space-y-2 mb-4">
                    {roadmap.steps.map((step, index) => (
                      <div 
                        key={step.id}
                        className={`flex items-center gap-3 p-3 rounded-lg border ${
                          step.status === "in-progress" ? "border-primary bg-primary/5" : ""
                        }`}
                      >
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted text-sm font-semibold">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <span className={`font-medium ${step.status === "locked" ? "text-muted-foreground" : ""}`}>
                            {step.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(step.status)}
                          {getStatusBadge(step.status)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <Button className="w-full md:w-auto">
                    {roadmap.progress > 0 ? "Continue Learning" : "Start Roadmap"}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Roadmaps;
