import { Upload, FileImage, FilePlus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

const UploadSection = () => {
  const { toast } = useToast();

  const handleFileUpload = () => {
    toast({
      title: "Upload Ready",
      description: "Backend integration coming soon for OCR processing",
    });
  };

  return (
    <div className="space-y-6">
      <Card className="p-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-6 bg-gradient-primary rounded-2xl">
              <Upload className="w-12 h-12 text-primary-foreground" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-card-foreground">Upload Attendance Sheets</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Upload scanned attendance sheets (PDF or images) for automatic processing and digitization
          </p>
          <div className="pt-4">
            <Button size="lg" onClick={handleFileUpload} className="gap-2">
              <FilePlus className="w-5 h-5" />
              Select Files
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <FileImage className="w-5 h-5 text-primary" />
            Supported Formats
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• PDF documents</li>
            <li>• JPEG/JPG images</li>
            <li>• PNG images</li>
            <li>• Scanned documents</li>
          </ul>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Processing Features</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>• Automatic table detection</li>
            <li>• Roll number extraction</li>
            <li>• Signature verification</li>
            <li>• Anomaly detection</li>
          </ul>
        </Card>
      </div>
    </div>
  );
};

export default UploadSection;
