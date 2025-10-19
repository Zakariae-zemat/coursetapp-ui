import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { School, MapPin, Users, BookOpen, Search } from "lucide-react";

const Universities = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const universities = [
    {
      id: 1,
      name: "Stanford University",
      location: "Stanford, CA",
      courses: 45,
      students: 12500,
      rating: 4.9,
      logo: "https://images.unsplash.com/photo-1562774053-701939374585?w=100&h=100&fit=crop",
      description: "Leading research university with cutting-edge courses in technology and business",
    },
    {
      id: 2,
      name: "MIT",
      location: "Cambridge, MA",
      courses: 52,
      students: 18200,
      rating: 4.9,
      logo: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=100&h=100&fit=crop",
      description: "World-renowned institution for science, technology, and engineering education",
    },
    {
      id: 3,
      name: "Harvard University",
      location: "Cambridge, MA",
      courses: 38,
      students: 15600,
      rating: 4.8,
      logo: "https://images.unsplash.com/photo-1519452575417-564c1401ecc0?w=100&h=100&fit=crop",
      description: "Prestigious university offering diverse programs across all disciplines",
    },
    {
      id: 4,
      name: "UC Berkeley",
      location: "Berkeley, CA",
      courses: 41,
      students: 14300,
      rating: 4.7,
      logo: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?w=100&h=100&fit=crop",
      description: "Top public research university with strong programs in technology and sciences",
    },
  ];

  const filteredUniversities = universities.filter(uni =>
    uni.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    uni.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero py-12">
        <div className="container">
          <div className="flex items-center gap-3 mb-2">
            <School className="h-8 w-8 text-primary-foreground" />
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">
              Partner Universities
            </h1>
          </div>
          <p className="text-lg text-primary-foreground/90">
            Learn from top institutions around the world
          </p>
        </div>
      </div>

      <div className="container py-8">
        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search universities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Universities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredUniversities.map((university) => (
            <Card key={university.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start gap-4">
                  <img
                    src={university.logo}
                    alt={university.name}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <CardTitle className="mb-1">{university.name}</CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {university.location}
                    </CardDescription>
                  </div>
                  <Badge variant="secondary" className="text-sm">
                    ⭐ {university.rating}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  {university.description}
                </p>

                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <BookOpen className="h-4 w-4" />
                    <span>{university.courses} courses</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{university.students.toLocaleString()} students</span>
                  </div>
                </div>

                <Button className="w-full">
                  View Courses
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Universities;
