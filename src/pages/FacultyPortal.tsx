import { useState } from "react";
import { Upload, MessageSquare, FileSpreadsheet, AlertCircle, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import UploadSection from "@/components/faculty/UploadSection";
import AIAssistant from "@/components/faculty/AIAssistant";
import ReportsSection from "@/components/faculty/ReportsSection";
import EventCardsSection from "@/components/faculty/EventCardsSection";

const FacultyPortal = () => {
  const [activeTab, setActiveTab] = useState("upload");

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
                <p className="text-sm text-muted-foreground">Computer Engineering Department</p>
              </div>
            </div>
            <Button variant="outline">Sign Out</Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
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
            <EventCardsSection />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default FacultyPortal;
