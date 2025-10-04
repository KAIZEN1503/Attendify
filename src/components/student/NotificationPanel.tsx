import { X, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

interface NotificationPanelProps {
  onClose: () => void;
}

const NotificationPanel = ({ onClose }: NotificationPanelProps) => {
  const notifications = [
    {
      id: 1,
      message: "Hey ninja! Your Data Structures attendance is at 72%. Time to attend some classes! 📚",
      type: "sarcastic",
      time: "2 hours ago",
    },
    {
      id: 2,
      message: "Looking good! You're maintaining 85% in Computer Networks. Keep it up, sensei! 🔥",
      type: "friendly",
      time: "1 day ago",
    },
    {
      id: 3,
      message: "Uh oh! Your Database Management attendance dropped to 68%. Let's fix that! 💪",
      type: "sarcastic",
      time: "2 days ago",
    },
    {
      id: 4,
      message: "Awesome! You've reached Elite status with 90%+ attendance. Rewards unlocked! 🏆",
      type: "friendly",
      time: "3 days ago",
    },
  ];

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-card border-l border-border shadow-2xl z-50 animate-in slide-in-from-right duration-300">
        <div className="flex flex-col h-full">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold">Notifications</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
              {notifications.map((notification) => (
                <Card
                  key={notification.id}
                  className={`p-4 ${
                    notification.type === "sarcastic"
                      ? "border-warning/50 bg-warning/5"
                      : "border-success/50 bg-success/5"
                  }`}
                >
                  <p className="text-sm mb-2">{notification.message}</p>
                  <p className="text-xs text-muted-foreground">{notification.time}</p>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    </>
  );
};

export default NotificationPanel;
