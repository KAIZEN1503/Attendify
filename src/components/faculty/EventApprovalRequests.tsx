import { useState } from "react";
import { Clock, CheckCircle, XCircle, User, Calendar, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { useData } from "@/contexts/DataContext";
import { useAuth } from "@/contexts/AuthContext";

const EventApprovalRequests = () => {
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);
  const [comments, setComments] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  
  const { eventRequests, updateEventRequestStatus } = useData();
  const { user } = useToast();
  const { toast } = useToast();

  const pendingRequests = eventRequests.filter(req => req.status === 'pending');

  const handleApprove = async (requestId: string) => {
    setIsProcessing(true);
    try {
      await updateEventRequestStatus(requestId, 'approved', user?.firstName || 'Faculty', comments);
      toast({
        title: "✅ Request Approved",
        description: "The event attendance request has been approved and the student has been notified.",
      });
      setComments("");
    } catch (error) {
      toast({
        title: "Approval Failed",
        description: "Failed to approve the request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReject = async (requestId: string) => {
    setIsProcessing(true);
    try {
      await updateEventRequestStatus(requestId, 'rejected', user?.firstName || 'Faculty', comments);
      toast({
        title: "❌ Request Rejected",
        description: "The event attendance request has been rejected and the student has been notified.",
      });
      setComments("");
    } catch (error) {
      toast({
        title: "Rejection Failed",
        description: "Failed to reject the request. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Event Attendance Requests</h2>
        <div className="text-sm text-muted-foreground">
          {pendingRequests.length} pending requests
        </div>
      </div>

      {/* Pending Requests */}
      <div className="space-y-4">
        {pendingRequests.length === 0 ? (
          <Card className="p-6 text-center">
            <Clock className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Pending Requests</h3>
            <p className="text-muted-foreground">
              All event attendance requests have been processed.
            </p>
          </Card>
        ) : (
          pendingRequests.map((request) => (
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
                      <User className="w-4 h-4" />
                      {request.studentName} ({request.rollNumber})
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      Event Date: {new Date(request.eventDate).toLocaleDateString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Applied: {new Date(request.requestedAt).toLocaleDateString()}
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4">{request.description}</p>
                  
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="gap-2"
                        >
                          <MessageSquare className="w-4 h-4" />
                          Add Comments
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Add Comments</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="comments">Comments</Label>
                            <Textarea
                              id="comments"
                              placeholder="Add your comments about this request..."
                              value={comments}
                              onChange={(e) => setComments(e.target.value)}
                              rows={3}
                            />
                          </div>
                          <div className="flex gap-2 justify-end">
                            <Button 
                              variant="outline" 
                              onClick={() => setComments("")}
                            >
                              Clear
                            </Button>
                            <Button 
                              onClick={() => {
                                setSelectedRequest(request.id);
                                setComments("");
                              }}
                            >
                              Save Comments
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleReject(request.id)}
                      disabled={isProcessing}
                      className="gap-2 text-red-600 hover:text-red-700"
                    >
                      <XCircle className="w-4 h-4" />
                      Reject
                    </Button>
                    
                    <Button 
                      size="sm"
                      onClick={() => handleApprove(request.id)}
                      disabled={isProcessing}
                      className="gap-2"
                    >
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* All Requests History */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">All Requests</h3>
        {eventRequests.length === 0 ? (
          <Card className="p-6 text-center">
            <MessageSquare className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Requests Yet</h3>
            <p className="text-muted-foreground">
              No event attendance requests have been submitted yet.
            </p>
          </Card>
        ) : (
          eventRequests
            .sort((a, b) => new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime())
            .map((request) => (
              <Card key={request.id} className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-medium">{request.eventName}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {request.studentName} ({request.rollNumber}) • {new Date(request.eventDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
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

export default EventApprovalRequests;
