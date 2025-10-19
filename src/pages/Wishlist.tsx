import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ShoppingCart, Trash2, BookOpen } from "lucide-react";

const Wishlist = () => {
  const navigate = useNavigate();
  
  const [wishlistCourses] = useState([
    {
      id: 5,
      title: "Advanced JavaScript Patterns",
      instructor: "John Doe",
      price: 89.99,
      rating: 4.7,
      students: 12500,
      thumbnail: "https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=300&h=200&fit=crop",
    },
    {
      id: 6,
      title: "Machine Learning Fundamentals",
      instructor: "Dr. Sarah Johnson",
      price: 129.99,
      rating: 4.9,
      students: 8300,
      thumbnail: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=300&h=200&fit=crop",
    },
    {
      id: 7,
      title: "Digital Marketing Mastery",
      instructor: "Mike Williams",
      price: 0,
      rating: 4.5,
      students: 15200,
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop",
    },
  ]);

  const addToCart = (courseId: number) => {
    console.log("Add to cart:", courseId);
    navigate("/cart");
  };

  const removeFromWishlist = (courseId: number) => {
    console.log("Remove from wishlist:", courseId);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-gradient-hero py-12">
        <div className="container">
          <div className="flex items-center gap-3 mb-2">
            <Heart className="h-8 w-8 text-primary-foreground" />
            <h1 className="text-3xl md:text-4xl font-bold text-primary-foreground">
              My Wishlist
            </h1>
          </div>
          <p className="text-lg text-primary-foreground/90">
            Courses you want to take later
          </p>
        </div>
      </div>

      <div className="container py-8">
        {wishlistCourses.length === 0 ? (
          <div className="text-center py-12">
            <Heart className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
            <h2 className="text-2xl font-bold mb-2">Your wishlist is empty</h2>
            <p className="text-muted-foreground mb-6">
              Start adding courses you're interested in!
            </p>
            <Button onClick={() => navigate("/courses")}>
              Browse Courses
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {wishlistCourses.map((course) => (
              <Card key={course.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative h-40 overflow-hidden bg-muted">
                  <img 
                    src={course.thumbnail} 
                    alt={course.title}
                    className="w-full h-full object-cover"
                  />
                  <Button
                    size="icon"
                    variant="destructive"
                    className="absolute top-3 right-3"
                    onClick={() => removeFromWishlist(course.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="line-clamp-2 flex-1">{course.title}</CardTitle>
                    <div className="text-xl font-bold text-primary">
                      {course.price === 0 ? "Free" : `$${course.price}`}
                    </div>
                  </div>
                  <CardDescription>by {course.instructor}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <span className="font-bold">{course.rating}</span>
                      <span className="text-muted-foreground">⭐</span>
                    </div>
                    <div className="text-muted-foreground">
                      {course.students.toLocaleString()} students
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      className="flex-1"
                      onClick={() => navigate(`/courses/${course.id}`)}
                    >
                      <BookOpen className="mr-2 h-4 w-4" />
                      View Details
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={() => addToCart(course.id)}
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
