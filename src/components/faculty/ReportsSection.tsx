import { FileSpreadsheet, Download, TrendingUp, AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DepartmentSummary from "./DepartmentSummary";

const ReportsSection = () => {
  const mockReports = [
    {
      id: 1,
      subject: "Data Structures",
      date: "2025-10-01",
      total: 120,
      defaulters: 8,
      anomalies: 2,
    },
    {
      id: 2,
      subject: "Computer Networks",
      date: "2025-10-01",
      total: 118,
      defaulters: 12,
      anomalies: 1,
    },
    {
      id: 3,
      subject: "Database Management",
      date: "2025-09-30",
      total: 115,
      defaulters: 5,
      anomalies: 0,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Attendance Reports</h2>
        <Button variant="outline" className="gap-2">
          <Download className="w-4 h-4" />
          Export All
        </Button>
      </div>

      <DepartmentSummary />

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-success/10 rounded-lg">
              <FileSpreadsheet className="w-6 h-6 text-success" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Reports</p>
              <p className="text-2xl font-bold">{mockReports.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-warning/10 rounded-lg">
              <TrendingUp className="w-6 h-6 text-warning" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Avg Defaulters</p>
              <p className="text-2xl font-bold">
                {Math.round(mockReports.reduce((acc, r) => acc + r.defaulters, 0) / mockReports.length)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-destructive/10 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-destructive" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Anomalies</p>
              <p className="text-2xl font-bold">
                {mockReports.reduce((acc, r) => acc + r.anomalies, 0)}
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        {mockReports.map((report) => (
          <Card key={report.id} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{report.subject}</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Processed on {new Date(report.date).toLocaleDateString()}
                </p>
                <div className="flex gap-3 mt-3">
                  <Badge variant="outline" className="gap-1">
                    Students: {report.total}
                  </Badge>
                  <Badge variant={report.defaulters > 10 ? "destructive" : "secondary"} className="gap-1">
                    Defaulters: {report.defaulters}
                  </Badge>
                  {report.anomalies > 0 && (
                    <Badge variant="outline" className="gap-1 border-warning text-warning">
                      Anomalies: {report.anomalies}
                    </Badge>
                  )}
                </div>
              </div>
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Download
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ReportsSection;
