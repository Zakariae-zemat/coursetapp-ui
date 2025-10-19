import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Award, Download, Share2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Certificate = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();

  const certificateData = {
    studentName: "John Doe",
    courseName: "Complete Web Development Bootcamp",
    instructorName: "Dr. Angela Yu",
    completionDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    certificateId: `CERT-${id}-${Date.now()}`,
  };

  const handleDownload = () => {
    // In a real app, this would generate and download a PDF
    toast({
      title: "Certificate Downloaded!",
      description: "Your certificate has been saved to your downloads folder.",
    });
  };

  const handleShare = () => {
    toast({
      title: "Share Certificate",
      description: "Certificate link copied to clipboard!",
    });
  };

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container max-w-4xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Your Certificate</h1>
            <p className="text-muted-foreground">
              Congratulations on completing the course!
            </p>
          </div>
          <Button variant="outline" onClick={() => navigate("/student/my-learning")}>
            Back to Courses
          </Button>
        </div>

        {/* Certificate Preview */}
        <Card className="p-12 bg-gradient-to-br from-background to-muted/30 border-2 relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-accent to-primary"></div>
          <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-accent to-primary"></div>
          
          <div className="text-center space-y-6 relative z-10">
            {/* Logo/Icon */}
            <div className="flex justify-center">
              <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center">
                <Award className="h-10 w-10 text-primary" />
              </div>
            </div>

            {/* Certificate Header */}
            <div>
              <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Certificate of Completion
              </h2>
              <p className="text-muted-foreground">
                This is to certify that
              </p>
            </div>

            {/* Student Name */}
            <div>
              <h3 className="text-5xl font-bold mb-2 text-foreground">
                {certificateData.studentName}
              </h3>
              <p className="text-muted-foreground">
                has successfully completed
              </p>
            </div>

            {/* Course Name */}
            <div className="py-4">
              <h4 className="text-3xl font-semibold text-primary mb-2">
                {certificateData.courseName}
              </h4>
              <p className="text-sm text-muted-foreground">
                Instructed by {certificateData.instructorName}
              </p>
            </div>

            {/* Date and ID */}
            <div className="flex justify-center gap-12 text-sm pt-8">
              <div className="text-center">
                <p className="text-muted-foreground mb-1">Date of Completion</p>
                <p className="font-semibold">{certificateData.completionDate}</p>
              </div>
              <div className="text-center">
                <p className="text-muted-foreground mb-1">Certificate ID</p>
                <p className="font-semibold font-mono text-xs">{certificateData.certificateId}</p>
              </div>
            </div>

            {/* Signature Line */}
            <div className="flex justify-center pt-8">
              <div className="text-center">
                <div className="w-48 border-t-2 border-foreground/20 mb-2"></div>
                <p className="font-semibold">{certificateData.instructorName}</p>
                <p className="text-sm text-muted-foreground">Course Instructor</p>
              </div>
            </div>

            {/* Decorative Border */}
            <div className="absolute top-8 right-8 w-32 h-32 border-4 border-primary/10 rounded-full"></div>
            <div className="absolute bottom-8 left-8 w-24 h-24 border-4 border-accent/10 rounded-full"></div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="mt-8 flex gap-4 justify-center">
          <Button onClick={handleDownload} size="lg" className="gap-2">
            <Download className="h-5 w-5" />
            Download PDF
          </Button>
          <Button onClick={handleShare} variant="outline" size="lg" className="gap-2">
            <Share2 className="h-5 w-5" />
            Share Certificate
          </Button>
        </div>

        {/* Info Box */}
        <Card className="mt-8 p-6 bg-muted/30">
          <h3 className="font-semibold mb-2">About This Certificate</h3>
          <p className="text-sm text-muted-foreground">
            This certificate validates that you have successfully completed all course requirements and assessments. 
            You can share this certificate on your LinkedIn profile, resume, or portfolio to showcase your achievement. 
            The certificate ID can be used to verify authenticity.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default Certificate;