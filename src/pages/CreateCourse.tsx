import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { Plus, X, Upload, Save, Eye } from "lucide-react";

const CreateCourse = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const [courseData, setCourseData] = useState({
    title: "",
    subtitle: "",
    description: "",
    category: "",
    level: "",
    price: "",
    isFree: false,
    language: "English",
    thumbnail: "",
  });

  const [curriculum, setCurriculum] = useState([
    { title: "Introduction", lessons: [""] },
  ]);

  const handleChange = (field: string, value: string | boolean) => {
    setCourseData(prev => ({ ...prev, [field]: value }));
  };

  const addSection = () => {
    setCurriculum([...curriculum, { title: "", lessons: [""] }]);
  };

  const removeSection = (index: number) => {
    setCurriculum(curriculum.filter((_, i) => i !== index));
  };

  const addLesson = (sectionIndex: number) => {
    const newCurriculum = [...curriculum];
    newCurriculum[sectionIndex].lessons.push("");
    setCurriculum(newCurriculum);
  };

  const removeLesson = (sectionIndex: number, lessonIndex: number) => {
    const newCurriculum = [...curriculum];
    newCurriculum[sectionIndex].lessons = newCurriculum[sectionIndex].lessons.filter((_, i) => i !== lessonIndex);
    setCurriculum(newCurriculum);
  };

  const updateSection = (index: number, title: string) => {
    const newCurriculum = [...curriculum];
    newCurriculum[index].title = title;
    setCurriculum(newCurriculum);
  };

  const updateLesson = (sectionIndex: number, lessonIndex: number, value: string) => {
    const newCurriculum = [...curriculum];
    newCurriculum[sectionIndex].lessons[lessonIndex] = value;
    setCurriculum(newCurriculum);
  };

  const handleSubmit = async (e: React.FormEvent, isDraft: boolean) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      toast({
        title: isDraft ? "Draft Saved" : "Course Submitted",
        description: isDraft 
          ? "Your course has been saved as a draft." 
          : "Your course has been submitted for review. We'll notify you once it's approved.",
      });
      navigate("/teacher/dashboard");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Create New Course</h1>
          <p className="text-muted-foreground">
            Fill in the details below to create your course
          </p>
        </div>

        <form className="space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>
                Provide the essential details about your course
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Course Title*</Label>
                <Input
                  id="title"
                  placeholder="e.g., Complete Web Development Bootcamp"
                  value={courseData.title}
                  onChange={(e) => handleChange("title", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subtitle">Subtitle</Label>
                <Input
                  id="subtitle"
                  placeholder="A brief description of what students will learn"
                  value={courseData.subtitle}
                  onChange={(e) => handleChange("subtitle", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description*</Label>
                <Textarea
                  id="description"
                  placeholder="Detailed course description..."
                  value={courseData.description}
                  onChange={(e) => handleChange("description", e.target.value)}
                  rows={6}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category*</Label>
                  <Select value={courseData.category} onValueChange={(value) => handleChange("category", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="development">Development</SelectItem>
                      <SelectItem value="design">Design</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                      <SelectItem value="marketing">Marketing</SelectItem>
                      <SelectItem value="data-science">Data Science</SelectItem>
                      <SelectItem value="photography">Photography</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="level">Difficulty Level*</Label>
                  <Select value={courseData.level} onValueChange={(value) => handleChange("level", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="thumbnail">Course Thumbnail</Label>
                <div className="flex gap-2">
                  <Input
                    id="thumbnail"
                    placeholder="Enter image URL or upload"
                    value={courseData.thumbnail}
                    onChange={(e) => handleChange("thumbnail", e.target.value)}
                  />
                  <Button type="button" variant="outline">
                    <Upload className="h-4 w-4 mr-2" />
                    Upload
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card>
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
              <CardDescription>
                Set the price for your course
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="isFree">Free Course</Label>
                  <p className="text-sm text-muted-foreground">
                    Make this course available for free
                  </p>
                </div>
                <Switch
                  id="isFree"
                  checked={courseData.isFree}
                  onCheckedChange={(checked) => handleChange("isFree", checked)}
                />
              </div>

              {!courseData.isFree && (
                <div className="space-y-2">
                  <Label htmlFor="price">Price (USD)*</Label>
                  <Input
                    id="price"
                    type="number"
                    placeholder="49.99"
                    value={courseData.price}
                    onChange={(e) => handleChange("price", e.target.value)}
                    min="0"
                    step="0.01"
                  />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Curriculum */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Curriculum</CardTitle>
                  <CardDescription>
                    Organize your course content into sections and lessons
                  </CardDescription>
                </div>
                <Button type="button" variant="outline" size="sm" onClick={addSection}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Section
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {curriculum.map((section, sectionIndex) => (
                <div key={sectionIndex} className="border rounded-lg p-4 space-y-4">
                  <div className="flex items-center gap-2">
                    <Input
                      placeholder="Section title (e.g., Introduction to React)"
                      value={section.title}
                      onChange={(e) => updateSection(sectionIndex, e.target.value)}
                    />
                    {curriculum.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeSection(sectionIndex)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>

                  <div className="space-y-2 ml-4">
                    {section.lessons.map((lesson, lessonIndex) => (
                      <div key={lessonIndex} className="flex items-center gap-2">
                        <Input
                          placeholder="Lesson title"
                          value={lesson}
                          onChange={(e) => updateLesson(sectionIndex, lessonIndex, e.target.value)}
                        />
                        {section.lessons.length > 1 && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => removeLesson(sectionIndex, lessonIndex)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    ))}
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => addLesson(sectionIndex)}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Lesson
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate("/teacher/dashboard")}
            >
              Cancel
            </Button>
            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={(e) => handleSubmit(e, true)}
                disabled={isLoading}
              >
                <Save className="h-4 w-4 mr-2" />
                Save as Draft
              </Button>
              <Button
                type="button"
                variant="hero"
                onClick={(e) => handleSubmit(e, false)}
                disabled={isLoading}
              >
                {isLoading ? "Submitting..." : "Submit for Review"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;
