import { Card } from "@/components/ui/card";
import { FileSpreadsheet, Users, AlertTriangle, CheckCircle } from "lucide-react";

const DepartmentSummary = () => {
  const summaryStats = [
    {
      label: "Total Students",
      value: "450",
      icon: Users,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      label: "Avg Attendance",
      value: "76.5%",
      icon: CheckCircle,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      label: "Total Defaulters",
      value: "45",
      icon: AlertTriangle,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      label: "Subjects Tracked",
      value: "12",
      icon: FileSpreadsheet,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
  ];

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
      {summaryStats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-3xl font-bold">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

export default DepartmentSummary;
