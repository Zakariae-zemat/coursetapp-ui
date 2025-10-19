import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { 
  Clock, Users, Star, Award, PlayCircle, FileText, 
  CheckCircle, Tag, Share2, Heart 
} from "lucide-react";

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);

  // Mock course data - replace with API call
  const course = {
    id: Number(id),
    title: "Complete Web Development Bootcamp",
    instructor: "Dr. Angela Yu",
    instructorBio: "Award-winning instructor with 10+ years of experience in web development and teaching.",
    description: "Master web development from beginner to advanced. This comprehensive course covers everything you need to know to become a professional web developer.",
    fullDescription: "This course is perfect for anyone looking to break into web development. You'll start with the fundamentals of HTML, CSS, and JavaScript, then progress to advanced topics like React, Node.js, databases, and deployment. By the end, you'll have built 15+ real-world projects and be ready for your first developer job.",
    price: 89.99,
    category: "Development",
    level: "Beginner",
    duration: "52 hours",
    students: 15234,
    rating: 4.8,
    reviews: 3421,
    language: "English",
    lastUpdated: "January 2024",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&h=400&fit=crop",
    isFree: false,
    enrolled: false,
    
    whatYouWillLearn: [
      "Build 15+ real-world web applications",
      "Master HTML5, CSS3, and modern JavaScript",
      "Learn React and build single-page applications",
      "Backend development with Node.js and Express",
      "Database management with MongoDB and SQL",
      "Deploy applications to production",
      "Version control with Git and GitHub",
      "Responsive design and mobile-first development",
    ],
    
    curriculum: [
      {
        section: "Introduction to Web Development",
        lectures: 12,
        duration: "2h 30m",
        lessons: ["Course Overview", "Setting Up Your Environment", "HTML Basics", "CSS Fundamentals"]
      },
      {
        section: "Advanced JavaScript",
        lectures: 18,
        duration: "4h 15m",
        lessons: ["ES6+ Features", "Async Programming", "DOM Manipulation", "APIs and Fetch"]
      },
      {
        section: "React Development",
        lectures: 24,
        duration: "6h 45m",
        lessons: ["Components and Props", "State Management", "Hooks", "React Router"]
      },
      {
        section: "Backend with Node.js",
        lectures: 20,
        duration: "5h 30m",
        lessons: ["Express Framework", "RESTful APIs", "Authentication", "Database Integration"]
      },
      {
        section: "Full-Stack Projects",
        lectures: 15,
        duration: "8h 20m",
        lessons: ["E-commerce Site", "Social Media App", "Task Manager", "Blog Platform"]
      },
    ],
    
    requirements: [
      "No programming experience needed - we'll start from scratch",
      "A computer with internet access",
      "Willingness to learn and practice",
    ],
  };

  const handleApplyCoupon = () => {
    // Simulate coupon validation
    const upperCode = couponCode.toUpperCase();
    if (upperCode === "SAVE20") {
      setAppliedDiscount(20);
      toast({
        title: "Coupon Applied!",
        description: "You saved 20% on this course",
      });
    } else if (upperCode === "SKIP20") {
      // Special bypass code for testing
      setAppliedDiscount(100);
      toast({
        title: "Test Mode Activated!",
        description: "Course is now free for testing. Proceed to enrollment.",
      });
    } else {
      toast({
        title: "Invalid Coupon",
        description: "Please check your coupon code and try again",
        variant: "destructive",
      });
    }
  };

  const handleEnroll = () => {
    // Skip checkout if course is free or 100% discount applied
    if (course.isFree || finalPrice === 0) {
      toast({
        title: "Enrollment Successful!",
        description: "You're now enrolled in the course. Start learning now!",
      });
      navigate(`/courses/${course.id}/learn`);
    } else if (appliedDiscount > 0) {
      navigate(`/checkout/${course.id}?discount=${appliedDiscount}`);
    } else {
      navigate(`/checkout/${course.id}`);
    }
  };

  const finalPrice = course.price * (1 - appliedDiscount / 100);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-muted/50 to-background">
        <div className="container py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="mb-4">
                <Badge variant="outline" className="mb-2">
                  {course.category}
                </Badge>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                {course.title}
              </h1>
              
              <p className="text-lg text-muted-foreground mb-6">
                {course.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-sm mb-6">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-accent text-accent" />
                    <span className="font-bold">{course.rating}</span>
                  </div>
                  <span className="text-muted-foreground">
                    ({course.reviews.toLocaleString()} reviews)
                  </span>
                </div>
                
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{course.students.toLocaleString()} students</span>
                </div>
                
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{course.duration}</span>
                </div>

                <Badge variant="secondary">{course.level}</Badge>
              </div>

              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <span>Created by <span className="text-foreground font-medium">{course.instructor}</span></span>
                <span>•</span>
                <span>Last updated {course.lastUpdated}</span>
                <span>•</span>
                <span>{course.language}</span>
              </div>

              {/* Course Image */}
              <div className="rounded-lg overflow-hidden mb-8 shadow-lg">
                <img 
                  src={course.image} 
                  alt={course.title}
                  className="w-full h-auto"
                />
              </div>

              {/* Tabs */}
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="w-full justify-start">
                  <TabsTrigger value="overview">Overview</TabsTrigger>
                  <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                  <TabsTrigger value="instructor">Instructor</TabsTrigger>
                  <TabsTrigger value="reviews">Reviews</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6 mt-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-4">What you'll learn</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {course.whatYouWillLearn.map((item, index) => (
                        <div key={index} className="flex gap-2">
                          <CheckCircle className="h-5 w-5 text-success mt-0.5 flex-shrink-0" />
                          <span className="text-sm">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h2 className="text-2xl font-bold mb-4">Description</h2>
                    <p className="text-muted-foreground leading-relaxed">
                      {course.fullDescription}
                    </p>
                  </div>

                  <Separator />

                  <div>
                    <h2 className="text-2xl font-bold mb-4">Requirements</h2>
                    <ul className="space-y-2">
                      {course.requirements.map((req, index) => (
                        <li key={index} className="flex gap-2 text-sm text-muted-foreground">
                          <span className="text-foreground">•</span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </TabsContent>

                <TabsContent value="curriculum" className="space-y-4 mt-6">
                  <h2 className="text-2xl font-bold">Course Curriculum</h2>
                  <div className="text-sm text-muted-foreground mb-4">
                    {course.curriculum.reduce((acc, s) => acc + s.lectures, 0)} lectures • 
                    Total {course.duration}
                  </div>
                  
                  {course.curriculum.map((section, index) => (
                    <Card key={index}>
                      <CardHeader>
                        <div className="flex justify-between items-start">
                          <div>
                            <CardTitle className="text-lg">
                              Section {index + 1}: {section.section}
                            </CardTitle>
                            <CardDescription className="mt-1">
                              {section.lectures} lectures • {section.duration}
                            </CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-2">
                          {section.lessons.map((lesson, lessonIndex) => (
                            <li key={lessonIndex} className="flex items-center gap-2 text-sm">
                              <PlayCircle className="h-4 w-4 text-muted-foreground" />
                              <span>{lesson}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="instructor" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>{course.instructor}</CardTitle>
                      <CardDescription>Professional Web Developer & Instructor</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-4">
                        {course.instructorBio}
                      </p>
                      <div className="flex gap-6 text-sm">
                        <div className="flex items-center gap-2">
                          <Star className="h-4 w-4 text-accent" />
                          <span>{course.rating} instructor rating</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="h-4 w-4" />
                          <span>{course.students.toLocaleString()} students</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <PlayCircle className="h-4 w-4" />
                          <span>12 courses</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="reviews" className="mt-6">
                  <div className="text-center py-12 text-muted-foreground">
                    <Star className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
                    <p>Reviews will be displayed here</p>
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <Card className="sticky top-20 shadow-xl">
                <CardContent className="p-6 space-y-4">
                  <div>
                    {appliedDiscount > 0 && (
                      <div className="text-2xl text-muted-foreground line-through mb-1">
                        ${course.price}
                      </div>
                    )}
                    <div className="text-4xl font-bold text-primary">
                      {course.isFree ? "Free" : `$${finalPrice.toFixed(2)}`}
                    </div>
                    {appliedDiscount > 0 && (
                      <Badge className="mt-2 bg-success text-success-foreground">
                        {appliedDiscount}% OFF Applied
                      </Badge>
                    )}
                  </div>

                  {!course.isFree && (
                    <div className="space-y-2">
                      <div className="flex gap-2">
                        <Input
                          placeholder="Enter coupon code"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                        />
                        <Button variant="outline" onClick={handleApplyCoupon}>
                          <Tag className="h-4 w-4" />
                          Apply
                        </Button>
                      </div>
                    </div>
                  )}

                  <Button 
                    className="w-full" 
                    variant="hero" 
                    size="lg"
                    onClick={handleEnroll}
                  >
                    {course.enrolled ? "Go to Course" : "Enroll Now"}
                  </Button>

                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Heart className="h-4 w-4" />
                      Wishlist
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Share2 className="h-4 w-4" />
                      Share
                    </Button>
                  </div>

                  <Separator />

                  <div className="space-y-3">
                    <h3 className="font-semibold">This course includes:</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <PlayCircle className="h-4 w-4 text-muted-foreground" />
                        <span>{course.duration} on-demand video</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span>Downloadable resources</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-muted-foreground" />
                        <span>Certificate of completion</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-muted-foreground" />
                        <span>Full lifetime access</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
