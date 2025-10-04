import { Card } from "@/components/ui/card";
import { Trophy, Star, Award, Medal } from "lucide-react";

interface LeaderboardEntry {
  rank: number;
  name: string;
  rollNo: string;
  attendance: number;
  tier: string;
}

const Leaderboard = () => {
  const topStudents: LeaderboardEntry[] = [
    { rank: 1, name: "Priya Sharma", rollNo: "CE21012", attendance: 96, tier: "Elite" },
    { rank: 2, name: "Rahul Kumar", rollNo: "CE21034", attendance: 94, tier: "Elite" },
    { rank: 3, name: "Anjali Patel", rollNo: "CE21056", attendance: 92, tier: "Elite" },
    { rank: 4, name: "Arjun Singh", rollNo: "CE21078", attendance: 88, tier: "Sensei" },
    { rank: 5, name: "Kavya Reddy", rollNo: "CE21090", attendance: 86, tier: "Sensei" },
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-accent" />;
      case 2:
        return <Medal className="w-6 h-6 text-tier-samurai" />;
      case 3:
        return <Award className="w-6 h-6 text-tier-sensei" />;
      default:
        return <Star className="w-6 h-6 text-muted-foreground" />;
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-6">
        <Trophy className="w-5 h-5 text-accent" />
        <h3 className="text-lg font-semibold">Top Performers</h3>
      </div>
      <div className="space-y-3">
        {topStudents.map((student) => (
          <div
            key={student.rollNo}
            className={`flex items-center gap-4 p-3 rounded-lg transition-all ${
              student.rank <= 3
                ? "bg-gradient-tier-elite/10 border border-tier-elite/20"
                : "bg-muted/50"
            }`}
          >
            <div className="flex items-center justify-center w-10">
              {getRankIcon(student.rank)}
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm">{student.name}</p>
              <p className="text-xs text-muted-foreground">{student.rollNo}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-lg">{student.attendance}%</p>
              <p className="text-xs text-tier-elite">{student.tier}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default Leaderboard;
