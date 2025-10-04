import { Upload } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const EventCardUpload = () => {
  const { toast } = useToast();

  const handleUpload = () => {
    toast({
      title: "Upload Ready",
      description: "Backend integration coming soon for event card uploads",
    });
  };

  return (
    <Card className="p-6">
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <Upload className="w-5 h-5 text-primary" />
        Event Attendance
      </h3>
      <p className="text-sm text-muted-foreground mb-4">
        Upload signed event participation cards to boost your attendance percentage
      </p>
      <Button onClick={handleUpload} variant="outline" className="w-full gap-2">
        <Upload className="w-4 h-4" />
        Upload Event Card
      </Button>
    </Card>
  );
};

export default EventCardUpload;
