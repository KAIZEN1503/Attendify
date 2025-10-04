import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Award, Upload, Bell, TrendingUp, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import TierBadge from "@/components/student/TierBadge";
import AttendanceCard from "@/components/student/AttendanceCard";
import EventCardUpload from "@/components/student/EventCardUpload";
import NotificationPanel from "@/components/student/NotificationPanel";
import AttendanceTrend from "@/components/student/AttendanceTrend";
import Leaderboard from "@/components/student/Leaderboard";
import AttendanceChart from "@/components/student/AttendanceChart";
import EventAttendanceApplication from "@/components/student/EventAttendanceApplication";
import AttendanceRecords from "@/components/student/AttendanceRecords";
import NotificationCenter from "@/components/shared/NotificationCenter";
import { useAuth } from "@/contexts/AuthContext";

const StudentPortal = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const { user, logout, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/student/login");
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

  // Mock student data
  const studentData = {
    name: `${user?.firstName} ${user?.lastName}`,
    rollNo: user?.rollNumber || "CE21045",
    totalAttendance: 78.5,
    subjects: [
      { name: "Data Structures", attendance: 85, total: 30, present: 25 },
      { name: "Computer Networks", attendance: 72, total: 28, present: 20 },
      { name: "Database Management", attendance: 80, total: 25, present: 20 },
      { name: "Operating Systems", attendance: 75, total: 32, present: 24 },
    ],
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{studentData.name}</h1>
              <p className="text-sm text-muted-foreground">{studentData.rollNo}</p>
            </div>
            <div className="flex items-center gap-3">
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
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Tier & Stats */}
          <div className="space-y-6">
            <TierBadge attendance={studentData.totalAttendance} />

            <Card className="p-6">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Overall Stats
              </h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-muted-foreground">Total Attendance</span>
                    <span className="font-semibold">{studentData.totalAttendance}%</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-tier-sensei transition-all"
                      style={{ width: `${studentData.totalAttendance}%` }}
                    />
                  </div>
                </div>
                <div className="pt-3 border-t border-border">
                  <p className="text-sm text-muted-foreground">Total Subjects</p>
                  <p className="text-2xl font-bold">{studentData.subjects.length}</p>
                </div>
              </div>
            </Card>

            <AttendanceChart />
            <EventCardUpload />
          </div>

          {/* Middle Column - Attendance Details */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">Subject-wise Attendance</h2>
            </div>

            <div className="grid gap-4">
              {studentData.subjects.map((subject, idx) => (
                <AttendanceCard key={idx} subject={subject} />
              ))}
            </div>
          </div>

          {/* Right Column - Trends & Leaderboard */}
          <div className="space-y-6">
            <AttendanceTrend subjects={studentData.subjects} />
            <Leaderboard />
          </div>
        </div>

        {/* Attendance Records from Faculty Uploads */}
        <div className="mt-8">
          <AttendanceRecords />
        </div>

        {/* Event Attendance Applications Section */}
        <div className="mt-8">
          <EventAttendanceApplication />
        </div>
      </main>

      {/* Notification Sidebar */}
      {showNotifications && (
        <NotificationPanel onClose={() => setShowNotifications(false)} />
      )}
    </div>
  );
};

export default StudentPortal;
