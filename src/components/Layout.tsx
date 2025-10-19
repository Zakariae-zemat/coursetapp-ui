import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { BookOpen, Menu, X, User, LogOut, LayoutDashboard, Bell, Heart, ShoppingCart, GraduationCap, Settings, School, Map } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const getDashboardRoute = () => {
    if (!user) return "/";
    if (user.role === "admin") return "/admin/dashboard";
    if (user.role === "teacher") return "/teacher/dashboard";
    return "/student/dashboard";
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="container flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="p-2 rounded-lg bg-gradient-hero">
              <BookOpen className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="bg-gradient-hero bg-clip-text text-transparent">
              LearnHub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link 
              to="/courses" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/courses") ? "text-primary" : "text-foreground"
              }`}
            >
              Courses
            </Link>
            <Link 
              to="/universities" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/universities") ? "text-primary" : "text-foreground"
              }`}
            >
              Universities
            </Link>
            <Link 
              to="/fields" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/fields") ? "text-primary" : "text-foreground"
              }`}
            >
              Fields
            </Link>
            <Link 
              to="/roadmaps" 
              className={`text-sm font-medium transition-colors hover:text-primary ${
                isActive("/roadmaps") ? "text-primary" : "text-foreground"
              }`}
            >
              Roadmaps
            </Link>
            {isAuthenticated && (
              <Link 
                to={getDashboardRoute()}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname.includes("dashboard") ? "text-primary" : "text-foreground"
                }`}
              >
                <LayoutDashboard className="h-4 w-4 inline mr-1" />
                Dashboard
              </Link>
            )}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => navigate("/notifications")}
                  className="relative"
                >
                  <Bell className="h-5 w-5" />
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                    3
                  </Badge>
                </Button>
                
                {user?.role === "student" && (
                  <>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => navigate("/wishlist")}
                    >
                      <Heart className="h-5 w-5" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => navigate("/cart")}
                      className="relative"
                    >
                      <ShoppingCart className="h-5 w-5" />
                      <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs">
                        2
                      </Badge>
                    </Button>
                  </>
                )}
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar>
                        <AvatarImage src={user?.avatar} alt={user?.name} />
                        <AvatarFallback>{user?.name?.charAt(0).toUpperCase()}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium">{user?.name}</p>
                        <p className="text-xs text-muted-foreground">{user?.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate(getDashboardRoute())}>
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Dashboard
                    </DropdownMenuItem>
                    {user?.role === "student" && (
                      <DropdownMenuItem onClick={() => navigate("/my-learning")}>
                        <GraduationCap className="mr-2 h-4 w-4" />
                        My Learning
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem onClick={() => navigate("/profile")}>
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate("/settings")}>
                      <Settings className="mr-2 h-4 w-4" />
                      Settings
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => navigate("/login")}>
                  Login
                </Button>
                <Button variant="hero" size="sm" onClick={() => navigate("/register")}>
                  Get Started
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-background animate-fade-in">
            <div className="container py-4 flex flex-col gap-3">
              <Link 
                to="/courses" 
                className="px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Courses
              </Link>
              <Link 
                to="/universities" 
                className="px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <School className="h-4 w-4 inline mr-2" />
                Universities
              </Link>
              <Link 
                to="/fields" 
                className="px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <BookOpen className="h-4 w-4 inline mr-2" />
                Fields
              </Link>
              <Link 
                to="/roadmaps" 
                className="px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Map className="h-4 w-4 inline mr-2" />
                Roadmaps
              </Link>
              {isAuthenticated && (
                <>
                  <Link 
                    to={getDashboardRoute()}
                    className="px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <LayoutDashboard className="h-4 w-4 inline mr-1" />
                    Dashboard
                  </Link>
                  {user?.role === "student" && (
                    <Link 
                      to="/my-learning"
                      className="px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <GraduationCap className="h-4 w-4 inline mr-2" />
                      My Learning
                    </Link>
                  )}
                  <Link 
                    to="/notifications"
                    className="px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors relative"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Bell className="h-4 w-4 inline mr-2" />
                    Notifications
                    <Badge className="ml-2 h-5 w-5 flex items-center justify-center p-0 text-xs">3</Badge>
                  </Link>
                  {user?.role === "student" && (
                    <>
                      <Link 
                        to="/wishlist"
                        className="px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <Heart className="h-4 w-4 inline mr-2" />
                        Wishlist
                      </Link>
                      <Link 
                        to="/cart"
                        className="px-4 py-2 text-sm font-medium hover:bg-muted rounded-md transition-colors relative"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <ShoppingCart className="h-4 w-4 inline mr-2" />
                        Cart
                        <Badge className="ml-2 h-5 w-5 flex items-center justify-center p-0 text-xs">2</Badge>
                      </Link>
                    </>
                  )}
                </>
              )}
              <div className="border-t pt-3 mt-2 flex flex-col gap-2">
                {isAuthenticated ? (
                  <>
                    <Button variant="ghost" className="justify-start" onClick={() => {
                      navigate("/profile");
                      setMobileMenuOpen(false);
                    }}>
                      <User className="h-4 w-4" />
                      Profile
                    </Button>
                    <Button variant="ghost" className="justify-start" onClick={() => {
                      navigate("/settings");
                      setMobileMenuOpen(false);
                    }}>
                      <Settings className="h-4 w-4" />
                      Settings
                    </Button>
                    <Button variant="outline" className="justify-start" onClick={handleLogout}>
                      <LogOut className="h-4 w-4" />
                      Logout
                    </Button>
                  </>
                ) : (
                  <>
                    <Button variant="ghost" onClick={() => {
                      navigate("/login");
                      setMobileMenuOpen(false);
                    }}>
                      Login
                    </Button>
                    <Button variant="hero" onClick={() => {
                      navigate("/register");
                      setMobileMenuOpen(false);
                    }}>
                      Get Started
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t bg-muted/30">
        <div className="container py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 font-bold text-lg mb-3">
                <div className="p-1.5 rounded-lg bg-gradient-hero">
                  <BookOpen className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="bg-gradient-hero bg-clip-text text-transparent">
                  LearnHub
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                Empowering learners and educators worldwide with quality online courses.
              </p>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Platform</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/courses" className="hover:text-primary transition-colors">Browse Courses</Link></li>
                <li><Link to="/become-teacher" className="hover:text-primary transition-colors">Teach on LearnHub</Link></li>
                <li><Link to="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Support</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/help" className="hover:text-primary transition-colors">Help Center</Link></li>
                <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
                <li><Link to="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold mb-3">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} LearnHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
