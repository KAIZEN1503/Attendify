import { CheckCircle, XCircle, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type EventCardStatus = "pending" | "approved" | "rejected";

type EventCard = {
  id: number;
  studentName: string;
  rollNo: string;
  eventName: string;
  date: string;
  status: EventCardStatus;
};

const EventCardsSection = () => {
  const mockEventCards: EventCard[] = [
    {
      id: 1,
      studentName: "Rahul Sharma",
      rollNo: "CE21001",
      eventName: "Tech Symposium 2025",
      date: "2025-10-03",
      status: "pending",
    },
    {
      id: 2,
      studentName: "Priya Patel",
      rollNo: "CE21023",
      eventName: "Hackathon",
      date: "2025-10-02",
      status: "pending",
    },
    {
      id: 3,
      studentName: "Arjun Kumar",
      rollNo: "CE21045",
      eventName: "Workshop on AI",
      date: "2025-10-01",
      status: "approved",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Event Attendance Cards</h2>
        <p className="text-muted-foreground">
          Review and approve student event participation cards
        </p>
      </div>

      <div className="grid gap-4">
        {mockEventCards.map((card) => (
          <Card key={card.id} className="p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-3 flex-1">
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-semibold">{card.studentName}</h3>
                    <Badge variant="outline">{card.rollNo}</Badge>
                    <Badge
                      variant={
                        card.status === "approved"
                          ? "default"
                          : card.status === "rejected"
                          ? "destructive"
                          : "secondary"
                      }
                      className="gap-1"
                    >
                      {card.status === "pending" && <Clock className="w-3 h-3" />}
                      {card.status === "approved" && <CheckCircle className="w-3 h-3" />}
                      {card.status === "rejected" && <XCircle className="w-3 h-3" />}
                      {card.status.charAt(0).toUpperCase() + card.status.slice(1)}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground mt-1">{card.eventName}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(card.date).toLocaleDateString()}
                  </p>
                </div>

                {card.status === "pending" && (
                  <div className="flex gap-2 mt-4">
                    <Button size="sm" variant="default" className="gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Approve
                    </Button>
                    <Button size="sm" variant="outline" className="gap-2">
                      <XCircle className="w-4 h-4" />
                      Reject
                    </Button>
                  </div>
                )}
              </div>

              <div className="w-32 h-32 bg-muted rounded-lg flex items-center justify-center">
                <p className="text-xs text-muted-foreground text-center px-2">
                  Event Card Image Preview
                </p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default EventCardsSection;
