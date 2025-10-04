import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const AttendanceChart = () => {
  const monthlyData = [
    { month: "Aug", percentage: 72 },
    { month: "Sep", percentage: 76 },
    { month: "Oct", percentage: 78.5 },
  ];

  const getBarColor = (percentage: number) => {
    if (percentage >= 75) return "bg-success";
    if (percentage >= 50) return "bg-warning";
    return "bg-destructive";
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-6">Monthly Progress</h3>
      <div className="space-y-6">
        {monthlyData.map((data, idx) => (
          <div key={idx} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-muted-foreground">
                {data.month}
              </span>
              <span className="text-sm font-bold">{data.percentage}%</span>
            </div>
            <div className="relative">
              <div className="h-8 bg-muted rounded-lg overflow-hidden">
                <div
                  className={`h-full ${getBarColor(data.percentage)} transition-all duration-500 flex items-center justify-end pr-2`}
                  style={{ width: `${data.percentage}%` }}
                >
                  {data.percentage >= 20 && (
                    <span className="text-xs font-semibold text-white">
                      {data.percentage}%
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default AttendanceChart;
