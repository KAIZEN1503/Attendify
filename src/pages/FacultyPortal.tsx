import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, MessageSquare, FileSpreadsheet, AlertCircle, Menu, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import UploadSection from "@/components/faculty/UploadSection";
import AIAssistant from "@/components/faculty/AIAssistant";
import ReportsSection from "@/components/faculty/ReportsSection";
import EventCardsSection from "@/components/faculty/EventCardsSection";
import EventApprovalRequests from "@/components/faculty/EventApprovalRequests";
import EventCreation from "@/components/faculty/EventCreation";
import NotificationCenter from "@/components/shared/NotificationCenter";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";

const FacultyPortal = () => {
  const [activeTab, setActiveTab] = useState("upload");
  const { user, logout, isAuthenticated, isLoading } = useAuth();
  const { eventRequests } = useData();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/faculty/login");
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Menu className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Faculty Portal</h1>
                <p className="text-sm text-muted-foreground">
                  Welcome, {user?.firstName} {user?.lastName}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <NotificationCenter />
              <Button variant="outline" onClick={handleLogout} className="gap-2">
                <LogOut className="w-4 h-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto lg:inline-grid">
            <TabsTrigger value="upload" className="gap-2">
              <Upload className="w-4 h-4" />
              Upload
            </TabsTrigger>
            <TabsTrigger value="assistant" className="gap-2">
              <MessageSquare className="w-4 h-4" />
              AI Assistant
            </TabsTrigger>
            <TabsTrigger value="reports" className="gap-2">
              <FileSpreadsheet className="w-4 h-4" />
              Reports
            </TabsTrigger>
            <TabsTrigger value="events" className="gap-2">
              <AlertCircle className="w-4 h-4" />
              Event Cards
            </TabsTrigger>
            <TabsTrigger value="approvals" className="gap-2 relative">
              <AlertCircle className="w-4 h-4" />
              Approvals
              {eventRequests.filter(req => req.status === 'pending').length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {eventRequests.filter(req => req.status === 'pending').length}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upload" className="space-y-6">
            <UploadSection />
          </TabsContent>

          <TabsContent value="assistant" className="space-y-6">
            <AIAssistant />
          </TabsContent>

          <TabsContent value="reports" className="space-y-6">
            <ReportsSection />
          </TabsContent>

          <TabsContent value="events" className="space-y-6">
            <EventCreation />
          </TabsContent>

          <TabsContent value="approvals" className="space-y-6">
            <EventApprovalRequests />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default FacultyPortal;
