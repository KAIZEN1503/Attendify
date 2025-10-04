import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

interface AttendanceCardProps {
  subject: {
    name: string;
    attendance: number;
    total: number;
    present: number;
  };
}

const AttendanceCard = ({ subject }: AttendanceCardProps) => {
  const getStatusColor = (attendance: number) => {
    if (attendance >= 75) return "text-success";
    if (attendance >= 50) return "text-warning";
    return "text-destructive";
  };

  const getProgressColor = (attendance: number) => {
    if (attendance >= 75) return "bg-success";
    if (attendance >= 50) return "bg-warning";
    return "bg-destructive";
  };

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold">{subject.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">
              {subject.present} / {subject.total} lectures attended
            </p>
          </div>
          <Badge
            variant={subject.attendance >= 75 ? "default" : "secondary"}
            className={`${getStatusColor(subject.attendance)} text-lg px-3 py-1`}
          >
            {subject.attendance}%
          </Badge>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium">{subject.attendance}%</span>
          </div>
          <Progress value={subject.attendance} className="h-2" />
        </div>

        {subject.attendance < 75 && (
          <p className="text-sm text-muted-foreground">
            Need {Math.ceil((75 * subject.total - 100 * subject.present) / 25)} more lectures for 75%
          </p>
        )}
      </div>
    </Card>
  );
};

export default AttendanceCard;
