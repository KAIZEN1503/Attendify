import { Award, Zap, Shield, Crown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TierBadgeProps {
  attendance: number;
}

const TierBadge = ({ attendance }: TierBadgeProps) => {
  const getTierInfo = (attendance: number) => {
    if (attendance >= 90) {
      return {
        name: "Elite",
        icon: Crown,
        gradient: "bg-gradient-tier-elite",
        textColor: "text-tier-elite",
        message: "Outstanding! Keep up the excellent work! 🏆",
        benefit: "Eligible for college rewards & coupons",
      };
    } else if (attendance >= 75) {
      return {
        name: "Sensei",
        icon: Shield,
        gradient: "bg-gradient-tier-sensei",
        textColor: "text-tier-sensei",
        message: "Great job! You're doing amazing! ⚡",
        benefit: "Strong attendance record",
      };
    } else if (attendance >= 50) {
      return {
        name: "Samurai",
        icon: Zap,
        gradient: "bg-gradient-tier-samurai",
        textColor: "text-tier-samurai",
        message: "Good progress, keep pushing! 💪",
        benefit: "On track for good standing",
      };
    } else {
      return {
        name: "Ninja",
        icon: Award,
        gradient: "bg-gradient-tier-ninja",
        textColor: "text-tier-ninja",
        message: "Time to level up! You can do this! 🎯",
        benefit: "Needs improvement",
      };
    }
  };

  const tier = getTierInfo(attendance);
  const TierIcon = tier.icon;

  return (
    <Card className="overflow-hidden">
      <div className={`${tier.gradient} p-6 text-white`}>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl">
            <TierIcon className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm opacity-90">Current Tier</p>
            <h3 className="text-2xl font-bold">{tier.name}</h3>
          </div>
        </div>
        <p className="text-sm opacity-90">{tier.message}</p>
      </div>
      <div className="p-4 bg-card">
        <p className="text-sm text-muted-foreground">{tier.benefit}</p>
        {tier.name === "Elite" && (
          <Badge className="mt-2 bg-accent text-accent-foreground">
            🎁 Rewards Available
          </Badge>
        )}
      </div>
    </Card>
  );
};

export default TierBadge;
