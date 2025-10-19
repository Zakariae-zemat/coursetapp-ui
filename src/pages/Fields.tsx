import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code, Palette, Briefcase, Brain, Camera, Music, Heart, Beaker, BookOpen, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Fields = () => {
  const navigate = useNavigate();

  const fields = [
    {
      id: 1,
      name: "Technology & Programming",
      icon: Code,
      courses: 156,
      color: "from-blue-500/20 to-cyan-500/20",
      description: "Web development, mobile apps, data science, and more",
    },
    {
      id: 2,
      name: "Design",
      icon: Palette,
      courses: 89,
      color: "from-purple-500/20 to-pink-500/20",
      description: "UI/UX, graphic design, animation, and visual arts",
    },
    {
      id: 3,
      name: "Business",
      icon: Briefcase,
      courses: 124,
      color: "from-green-500/20 to-emerald-500/20",
      description: "Marketing, management, entrepreneurship, and finance",
    },
    {
      id: 4,
      name: "Artificial Intelligence",
      icon: Brain,
      courses: 67,
      color: "from-orange-500/20 to-red-500/20",
      description: "Machine learning, deep learning, and AI applications",
    },
    {
      id: 5,
      name: "Photography",
      icon: Camera,
      courses: 45,
      color: "from-yellow-500/20 to-orange-500/20",
      description: "Digital photography, editing, and visual storytelling",
    },
    {
      id: 6,
      name: "Music",
      icon: Music,
      courses: 52,
      color: "from-indigo-500/20 to-purple-500/20",
      description: "Music production, theory, and instrument mastery",
    },
    {
      id: 7,
      name: "Health & Wellness",
      icon: Heart,
      courses: 78,
      color: "from-pink-500/20 to-rose-500/20",
      description: "Fitness, nutrition, mental health, and lifestyle",
    },
    {
      id: 8,
      name: "Science",
      icon: Beaker,
      courses: 41,
      color: "from-teal-500/20 to-cyan-500/20",
      description: "Physics, chemistry, biology, and environmental science",
    },
    {
      id: 9,
      name: "Personal Development",
      icon: TrendingUp,
      courses: 93,
      color: "from-amber-500/20 to-yellow-500/20",
      description: "Leadership, productivity, communication, and growth",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero py-12">
        <div className="container">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="h-8 w-8 text-primary-foreground" />
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">
              Browse by Field
            </h1>
          </div>
          <p className="text-lg text-primary-foreground/90">
            Explore courses across different disciplines
          </p>
        </div>
      </div>

      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fields.map((field) => {
            const Icon = field.icon;
            return (
              <Card 
                key={field.id}
                className="hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer"
                onClick={() => navigate(`/courses?field=${field.id}`)}
              >
                <CardHeader>
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${field.color} flex items-center justify-center mb-4`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-xl">{field.name}</CardTitle>
                  <CardDescription>{field.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      {field.courses} courses available
                    </span>
                    <Button variant="ghost" size="sm">
                      Explore →
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Fields;
