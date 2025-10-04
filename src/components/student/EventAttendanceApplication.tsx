import { useState } from "react";
import { Calendar, Clock, Users, Send, CheckCircle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { useData } from "@/contexts/DataContext";
import { useAuth } from "@/contexts/AuthContext";

const EventAttendanceApplication = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    eventName: "",
    eventDate: "",
    description: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const { addEventRequest, eventRequests } = useData();
  const { user } = useAuth();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate form data
      if (!formData.eventName.trim()) {
        toast({
          title: "Validation Error",
          description: "Please enter an event name.",
          variant: "destructive",
        });
        return;
      }

      if (!formData.eventDate) {
        toast({
          title: "Validation Error", 
          description: "Please select an event date.",
          variant: "destructive",
        });
        return;
      }

      if (!formData.description.trim()) {
        toast({
          title: "Validation Error",
          description: "Please provide a description for the event.",
          variant: "destructive",
        });
        return;
      }

      await addEventRequest({
        studentId: user?.id || "",
        studentName: `${user?.firstName} ${user?.lastName}`,
        rollNumber: user?.rollNumber || "",
        eventName: formData.eventName,
        eventDate: formData.eventDate,
        description: formData.description,
      });

      toast({
        title: "Application Submitted Successfully!",
        description: "Your event attendance request has been sent to faculty for approval. You'll be notified once it's reviewed.",
      });

      setFormData({ eventName: "", eventDate: "", description: "" });
      setIsOpen(false);
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Failed to submit your request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-yellow-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'text-green-600 bg-green-50';
      case 'rejected':
        return 'text-red-600 bg-red-50';
      default:
        return 'text-yellow-600 bg-yellow-50';
    }
  };

  const userRequests = eventRequests.filter(req => req.studentId === user?.id);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Event Attendance Applications</h2>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Send className="w-4 h-4" />
              Apply for Event Attendance
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Apply for Event Attendance</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="eventName">Event Name</Label>
                <Input
                  id="eventName"
                  name="eventName"
                  placeholder="Enter event name"
                  value={formData.eventName}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="eventDate">Event Date</Label>
                <Input
                  id="eventDate"
                  name="eventDate"
                  type="date"
                  value={formData.eventDate}
                  onChange={handleInputChange}
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="Describe the event and why you want to attend..."
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={3}
                  required
                />
              </div>
              
              <div className="flex gap-2 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Application History */}
      <div className="space-y-4">
        {userRequests.length === 0 ? (
          <Card className="p-6 text-center">
            <Calendar className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Applications Yet</h3>
            <p className="text-muted-foreground">
              You haven't applied for any event attendance yet. Click the button above to get started.
            </p>
          </Card>
        ) : (
          userRequests.map((request) => (
            <Card key={request.id} className="p-6">
              <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-semibold text-lg">{request.eventName}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                    {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                  </span>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(request.eventDate).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    Applied {new Date(request.requestedAt).toLocaleDateString()}
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-3">{request.description}</p>
                
                {request.comments && (
                  <div className="mt-3 p-3 bg-muted rounded-lg">
                    <p className="text-sm font-medium mb-1">Faculty Comments:</p>
                    <p className="text-sm text-muted-foreground">{request.comments}</p>
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-2 ml-4">
                {getStatusIcon(request.status)}
              </div>
            </div>
          </Card>
          ))
        )}
      </div>
    </div>
  );
};

export default EventAttendanceApplication;
