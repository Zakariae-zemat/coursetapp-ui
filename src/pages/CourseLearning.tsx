import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { 
  CheckCircle, Circle, PlayCircle, FileText, Download, 
  Star, Award, ChevronLeft, ChevronRight, Lock 
} from "lucide-react";

const CourseLearning = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentLesson, setCurrentLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState<number[]>([0, 1, 2]);
  const [review, setReview] = useState({ rating: 0, comment: "" });

  const course = {
    id: Number(id),
    title: "Complete Web Development Bootcamp",
    instructor: "Dr. Angela Yu",
    progress: 35,
    
    chapters: [
      {
        id: 1,
        title: "Introduction to Web Development",
        lessons: [
          { id: 0, title: "Welcome to the Course", type: "video", duration: "5:30", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
          { id: 1, title: "Setting Up Your Environment", type: "video", duration: "12:45", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
          { id: 2, title: "HTML Basics", type: "video", duration: "18:20", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
          { id: 3, title: "Course Resources", type: "pdf", url: "#" },
        ],
      },
      {
        id: 2,
        title: "CSS Fundamentals",
        lessons: [
          { id: 4, title: "CSS Syntax and Selectors", type: "video", duration: "15:30", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
          { id: 5, title: "Box Model Deep Dive", type: "video", duration: "22:15", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
          { id: 6, title: "Flexbox Guide", type: "pdf", url: "#" },
          { id: 7, title: "CSS Grid Layout", type: "video", duration: "25:40", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
        ],
      },
      {
        id: 3,
        title: "JavaScript Basics",
        lessons: [
          { id: 8, title: "Variables and Data Types", type: "video", duration: "20:10", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
          { id: 9, title: "Functions and Scope", type: "video", duration: "18:45", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
          { id: 10, title: "DOM Manipulation", type: "video", duration: "28:30", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
          { id: 11, title: "JavaScript Cheatsheet", type: "pdf", url: "#" },
        ],
      },
    ],
  };

  const allLessons = course.chapters.flatMap(chapter => chapter.lessons);
  const currentLessonData = allLessons[currentLesson];
  const totalLessons = allLessons.length;
  const progressPercentage = (completedLessons.length / totalLessons) * 100;
  const allLessonsCompleted = completedLessons.length === totalLessons;

  const handleMarkComplete = () => {
    if (!completedLessons.includes(currentLesson)) {
      setCompletedLessons([...completedLessons, currentLesson]);
      toast({
        title: "Lesson Completed!",
        description: "Great progress! Keep learning.",
      });
    }
  };

  const handleNextLesson = () => {
    if (currentLesson < totalLessons - 1) {
      setCurrentLesson(currentLesson + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePreviousLesson = () => {
    if (currentLesson > 0) {
      setCurrentLesson(currentLesson - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleDownloadCertificate = () => {
    navigate(`/certificate/${course.id}`);
  };

  const handleSubmitReview = () => {
    if (review.rating === 0) {
      toast({
        title: "Please select a rating",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Review Submitted!",
      description: "Thank you for your feedback.",
    });
    setReview({ rating: 0, comment: "" });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b sticky top-0 bg-background z-10">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigate("/student/my-learning")}
              >
                <ChevronLeft className="h-4 w-4 mr-1" />
                Back to Courses
              </Button>
              <div>
                <h1 className="font-bold">{course.title}</h1>
                <p className="text-sm text-muted-foreground">by {course.instructor}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Your Progress</p>
                <p className="font-semibold">{Math.round(progressPercentage)}%</p>
              </div>
              <Progress value={progressPercentage} className="w-32" />
            </div>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Video/Content Player */}
            <Card>
              <CardContent className="p-0">
                {currentLessonData?.type === "video" ? (
                  <div className="relative aspect-video bg-black rounded-t-lg overflow-hidden">
                    <iframe
                      src={currentLessonData.videoUrl}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="aspect-video bg-muted flex flex-col items-center justify-center gap-4 rounded-t-lg">
                    <FileText className="h-16 w-16 text-muted-foreground" />
                    <div className="text-center">
                      <p className="font-semibold mb-2">{currentLessonData?.title}</p>
                      <Button>
                        <Download className="h-4 w-4 mr-2" />
                        Download PDF
                      </Button>
                    </div>
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold mb-2">{currentLessonData?.title}</h2>
                      {currentLessonData?.duration && (
                        <p className="text-sm text-muted-foreground">Duration: {currentLessonData.duration}</p>
                      )}
                    </div>
                    <Button 
                      onClick={handleMarkComplete}
                      variant={completedLessons.includes(currentLesson) ? "outline" : "default"}
                      disabled={completedLessons.includes(currentLesson)}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      {completedLessons.includes(currentLesson) ? "Completed" : "Mark as Complete"}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <Button
                      variant="outline"
                      onClick={handlePreviousLesson}
                      disabled={currentLesson === 0}
                    >
                      <ChevronLeft className="h-4 w-4 mr-2" />
                      Previous
                    </Button>
                    <span className="text-sm text-muted-foreground">
                      Lesson {currentLesson + 1} of {totalLessons}
                    </span>
                    <Button
                      onClick={handleNextLesson}
                      disabled={currentLesson === totalLessons - 1}
                    >
                      Next
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Certificate Section */}
            {allLessonsCompleted && (
              <Card className="border-success bg-success/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-6 w-6 text-success" />
                    Congratulations! You've completed this course
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    You've successfully completed all lessons in this course. Download your certificate to showcase your achievement!
                  </p>
                  <Button onClick={handleDownloadCertificate} className="bg-success text-success-foreground hover:bg-success/90">
                    <Award className="h-4 w-4 mr-2" />
                    Download Certificate
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Reviews Section */}
            <Card>
              <CardHeader>
                <CardTitle>Leave a Review</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium mb-2">Your Rating</p>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setReview({ ...review, rating: star })}
                        className="transition-transform hover:scale-110"
                      >
                        <Star
                          className={`h-8 w-8 ${
                            star <= review.rating
                              ? "fill-accent text-accent"
                              : "text-muted-foreground"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium mb-2">Your Review</p>
                  <Textarea
                    placeholder="Share your learning experience..."
                    value={review.comment}
                    onChange={(e) => setReview({ ...review, comment: e.target.value })}
                    rows={4}
                  />
                </div>
                <Button onClick={handleSubmitReview}>Submit Review</Button>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Course Content */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24">
              <CardHeader>
                <CardTitle>Course Content</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {completedLessons.length} of {totalLessons} lessons completed
                </p>
              </CardHeader>
              <CardContent className="p-0">
                <div className="max-h-[600px] overflow-y-auto">
                  {course.chapters.map((chapter) => (
                    <div key={chapter.id} className="border-t first:border-t-0">
                      <div className="p-4 bg-muted/30">
                        <h3 className="font-semibold text-sm">{chapter.title}</h3>
                      </div>
                      <div>
                        {chapter.lessons.map((lesson) => {
                          const isCompleted = completedLessons.includes(lesson.id);
                          const isCurrent = currentLesson === lesson.id;
                          
                          return (
                            <button
                              key={lesson.id}
                              onClick={() => setCurrentLesson(lesson.id)}
                              className={`w-full p-4 flex items-start gap-3 hover:bg-muted/50 transition-colors border-l-4 ${
                                isCurrent
                                  ? "border-primary bg-primary/5"
                                  : isCompleted
                                  ? "border-success"
                                  : "border-transparent"
                              }`}
                            >
                              <div className="mt-0.5">
                                {isCompleted ? (
                                  <CheckCircle className="h-5 w-5 text-success" />
                                ) : isCurrent ? (
                                  <PlayCircle className="h-5 w-5 text-primary" />
                                ) : lesson.type === "video" ? (
                                  <Circle className="h-5 w-5 text-muted-foreground" />
                                ) : (
                                  <FileText className="h-5 w-5 text-muted-foreground" />
                                )}
                              </div>
                              <div className="flex-1 text-left">
                                <p className={`text-sm font-medium ${isCurrent ? "text-primary" : ""}`}>
                                  {lesson.title}
                                </p>
                                {lesson.duration && (
                                  <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseLearning;