import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface Subject {
  name: string;
  attendance: number;
  total: number;
  present: number;
}

interface AttendanceTrendProps {
  subjects: Subject[];
}

const AttendanceTrend = ({ subjects }: AttendanceTrendProps) => {
  const calculateTrend = (attendance: number) => {
    if (attendance >= 80) return "up";
    if (attendance >= 60) return "stable";
    return "down";
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="w-5 h-5 text-success" />;
      case "down":
        return <TrendingDown className="w-5 h-5 text-destructive" />;
      default:
        return <Minus className="w-5 h-5 text-warning" />;
    }
  };

  const getTrendMessage = (trend: string) => {
    switch (trend) {
      case "up":
        return "Excellent progress!";
      case "down":
        return "Needs attention";
      default:
        return "Stable";
    }
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">Attendance Trends</h3>
      <div className="space-y-4">
        {subjects.map((subject, idx) => {
          const trend = calculateTrend(subject.attendance);
          return (
            <div key={idx} className="flex items-center justify-between">
              <div className="flex-1">
                <p className="font-medium text-sm">{subject.name}</p>
                <div className="flex items-center gap-2 mt-1">
                  {getTrendIcon(trend)}
                  <span className="text-xs text-muted-foreground">
                    {getTrendMessage(trend)}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg">{subject.attendance}%</p>
                <p className="text-xs text-muted-foreground">
                  {subject.present}/{subject.total}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

export default AttendanceTrend;
