import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Layout } from "./components/Layout";
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CourseList from "./pages/CourseList";
import CourseDetail from "./pages/CourseDetail";
import CourseLearning from "./pages/CourseLearning";
import Certificate from "./pages/Certificate";
import StudentDashboard from "./pages/StudentDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Profile from "./pages/Profile";
import CreateCourse from "./pages/CreateCourse";
import Checkout from "./pages/Checkout";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import MyLearning from "./pages/MyLearning";
import Settings from "./pages/Settings";
import Notifications from "./pages/Notifications";
import Universities from "./pages/Universities";
import Fields from "./pages/Fields";
import Roadmaps from "./pages/Roadmaps";
import CreateRoadmap from "./pages/CreateRoadmap";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Layout><Landing /></Layout>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/courses" element={<Layout><CourseList /></Layout>} />
            <Route path="/courses/:id" element={<Layout><CourseDetail /></Layout>} />
            <Route 
              path="/courses/:id/learn" 
              element={
                <ProtectedRoute>
                  <CourseLearning />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/certificate/:id" 
              element={
                <ProtectedRoute>
                  <Layout><Certificate /></Layout>
                </ProtectedRoute>
              } 
            />
            
            {/* Protected Routes - Student */}
            <Route 
              path="/student/dashboard" 
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <Layout><StudentDashboard /></Layout>
                </ProtectedRoute>
              } 
            />
            
            {/* Protected Routes - Teacher */}
            <Route 
              path="/teacher/dashboard" 
              element={
                <ProtectedRoute allowedRoles={["teacher"]}>
                  <Layout><TeacherDashboard /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/teacher/create-course" 
              element={
                <ProtectedRoute allowedRoles={["teacher"]}>
                  <Layout><CreateCourse /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/teacher/edit-course/:id" 
              element={
                <ProtectedRoute allowedRoles={["teacher"]}>
                  <Layout><CreateCourse /></Layout>
                </ProtectedRoute>
              } 
            />
            
            {/* Protected Routes - Admin */}
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <Layout><AdminDashboard /></Layout>
                </ProtectedRoute>
              } 
            />
            
            {/* Protected Routes - All Authenticated Users */}
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute>
                  <Layout><Profile /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/checkout/:id" 
              element={
                <ProtectedRoute>
                  <Layout><Checkout /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/wishlist" 
              element={
                <ProtectedRoute>
                  <Layout><Wishlist /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/cart" 
              element={
                <ProtectedRoute>
                  <Layout><Cart /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/my-learning" 
              element={
                <ProtectedRoute>
                  <Layout><MyLearning /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/settings" 
              element={
                <ProtectedRoute>
                  <Layout><Settings /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/notifications" 
              element={
                <ProtectedRoute>
                  <Layout><Notifications /></Layout>
                </ProtectedRoute>
              } 
            />
            
            {/* Public discovery pages */}
            <Route path="/universities" element={<Layout><Universities /></Layout>} />
            <Route path="/fields" element={<Layout><Fields /></Layout>} />
            <Route path="/roadmaps" element={<Layout><Roadmaps /></Layout>} />
            
            {/* Student Roadmap Management */}
            <Route 
              path="/student/roadmaps" 
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <Layout><Roadmaps /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/student/create-roadmap" 
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <Layout><CreateRoadmap /></Layout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/student/my-learning" 
              element={
                <ProtectedRoute allowedRoles={["student"]}>
                  <Layout><MyLearning /></Layout>
                </ProtectedRoute>
              } 
            />
            
            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
