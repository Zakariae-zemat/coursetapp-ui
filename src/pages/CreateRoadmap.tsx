import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Plus, X, Search, Sparkles } from "lucide-react";

const CreateRoadmap = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [roadmapTitle, setRoadmapTitle] = useState("");
  const [roadmapDescription, setRoadmapDescription] = useState("");
  const [selectedCourses, setSelectedCourses] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Mock available courses
  const availableCourses = [
    {
      id: 1,
      title: "Introduction to Machine Learning",
      instructor: "Dr. Andrew Ng",
      duration: "10 weeks",
      level: "Beginner",
      thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=300&h=200&fit=crop",
    },
    {
      id: 2,
      title: "Deep Learning Specialization",
      instructor: "Dr. Andrew Ng",
      duration: "12 weeks",
      level: "Intermediate",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop",
    },
    {
      id: 3,
      title: "Python for Data Science",
      instructor: "Jose Portilla",
      duration: "8 weeks",
      level: "Beginner",
      thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=300&h=200&fit=crop",
    },
    {
      id: 4,
      title: "Natural Language Processing",
      instructor: "Dan Jurafsky",
      duration: "10 weeks",
      level: "Advanced",
      thumbnail: "https://images.unsplash.com/photo-1516110833967-0b5716ca1387?w=300&h=200&fit=crop",
    },
    {
      id: 5,
      title: "Computer Vision Fundamentals",
      instructor: "Fei-Fei Li",
      duration: "9 weeks",
      level: "Intermediate",
      thumbnail: "https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?w=300&h=200&fit=crop",
    },
  ];

  // Mock AI recommendations
  const recommendedCourses = [
    {
      id: 6,
      title: "Mathematics for Machine Learning",
      instructor: "Imperial College London",
      duration: "8 weeks",
      level: "Beginner",
      reason: "Foundation for ML concepts",
      thumbnail: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=300&h=200&fit=crop",
    },
    {
      id: 7,
      title: "MLOps: Machine Learning Operations",
      instructor: "Google Cloud",
      duration: "6 weeks",
      level: "Intermediate",
      reason: "Deploy ML models to production",
      thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&h=200&fit=crop",
    },
  ];

  const filteredCourses = availableCourses.filter(course =>
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddCourse = (course: any) => {
    if (!selectedCourses.find(c => c.id === course.id)) {
      setSelectedCourses([...selectedCourses, course]);
      toast({
        title: "Course Added",
        description: `${course.title} has been added to your roadmap.`,
      });
    }
  };

  const handleRemoveCourse = (courseId: number) => {
    setSelectedCourses(selectedCourses.filter(c => c.id !== courseId));
  };

  const handleSaveRoadmap = () => {
    if (!roadmapTitle.trim()) {
      toast({
        title: "Title Required",
        description: "Please enter a title for your roadmap.",
        variant: "destructive",
      });
      return;
    }

    if (selectedCourses.length === 0) {
      toast({
        title: "Add Courses",
        description: "Please add at least one course to your roadmap.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Roadmap Created!",
      description: `Your "${roadmapTitle}" roadmap has been saved.`,
    });
    navigate("/student/roadmaps");
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero py-12">
        <div className="container">
          <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-2">
            Create Your Learning Roadmap
          </h1>
          <p className="text-lg text-primary-foreground/90">
            Build a personalized learning path to achieve your goals
          </p>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Roadmap Details & Selected Courses */}
          <div className="lg:col-span-2 space-y-6">
            {/* Roadmap Info */}
            <Card>
              <CardHeader>
                <CardTitle>Roadmap Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Roadmap Title</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Machine Learning Mastery"
                    value={roadmapTitle}
                    onChange={(e) => setRoadmapTitle(e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what you want to learn..."
                    value={roadmapDescription}
                    onChange={(e) => setRoadmapDescription(e.target.value)}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Selected Courses */}
            <Card>
              <CardHeader>
                <CardTitle>Your Learning Path ({selectedCourses.length} courses)</CardTitle>
                <CardDescription>
                  Drag to reorder courses in your preferred sequence
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedCourses.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <p>No courses added yet. Search and add courses from the right panel.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {selectedCourses.map((course, index) => (
                      <div
                        key={course.id}
                        className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/50"
                      >
                        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                          {index + 1}
                        </div>
                        <img
                          src={course.thumbnail}
                          alt={course.title}
                          className="w-16 h-16 rounded object-cover"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold">{course.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {course.instructor} • {course.duration}
                          </p>
                        </div>
                        <Badge variant="outline">{course.level}</Badge>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleRemoveCourse(course.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-6 flex gap-3">
                  <Button onClick={handleSaveRoadmap} className="flex-1">
                    Save Roadmap
                  </Button>
                  <Button variant="outline" onClick={() => navigate("/student/roadmaps")}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Course Browser */}
          <div className="lg:col-span-1 space-y-6">
            {/* AI Recommendations */}
            <Card className="border-primary">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  AI Recommendations
                </CardTitle>
                <CardDescription>
                  Based on your roadmap title
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {recommendedCourses.map((course) => (
                  <div key={course.id} className="border rounded-lg p-3 space-y-2">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-24 rounded object-cover"
                    />
                    <h4 className="font-semibold text-sm">{course.title}</h4>
                    <p className="text-xs text-muted-foreground">{course.instructor}</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="text-xs">{course.level}</Badge>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleAddCourse(course)}
                      >
                        <Plus className="h-3 w-3 mr-1" />
                        Add
                      </Button>
                    </div>
                    <p className="text-xs text-primary italic">💡 {course.reason}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Course Search */}
            <Card>
              <CardHeader>
                <CardTitle>Browse Courses</CardTitle>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search courses..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </CardHeader>
              <CardContent className="space-y-3 max-h-[600px] overflow-y-auto">
                {filteredCourses.map((course) => (
                  <div key={course.id} className="border rounded-lg p-3 space-y-2">
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full h-24 rounded object-cover"
                    />
                    <h4 className="font-semibold text-sm">{course.title}</h4>
                    <p className="text-xs text-muted-foreground">
                      {course.instructor} • {course.duration}
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="text-xs">{course.level}</Badge>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleAddCourse(course)}
                        disabled={selectedCourses.some(c => c.id === course.id)}
                      >
                        <Plus className="h-3 w-3 mr-1" />
                        {selectedCourses.some(c => c.id === course.id) ? "Added" : "Add"}
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateRoadmap;