// src/components/faculty/UploadSection.tsx
import { useState, useCallback } from "react";
import { Upload, FileText, Download, X, CheckCircle, AlertCircle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { googleVisionOCR } from "@/services/googleVisionService";
import { fileExtractor, ExtractedData } from "@/services/fileExtractor";
import { useToast } from "@/hooks/use-toast";

const UploadSection = () => {
  const [file, setFile] = useState<File | null>(null);
  const [extractedData, setExtractedData] = useState<ExtractedData | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<number | null>(null);
  const [rawText, setRawText] = useState<string>('');
  const { toast } = useToast();

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setExtractedData(null);
      setError(null);
      setProgress(0);
      setConfidence(null);
      setRawText('');
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      setFile(droppedFile);
      setExtractedData(null);
      setError(null);
      setProgress(0);
      setConfidence(null);
      setRawText('');
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  }, []);

  const processFile = async () => {
    if (!file) return;

    setIsProcessing(true);
    setError(null);
    setProgress(0);

    try {
      const isImage = file.type.startsWith('image/');
      let data: ExtractedData;

      if (isImage) {
        // Use Google Vision API for images
        const result = await googleVisionOCR.extractTableData(file, setProgress);
        
        if (result.success) {
          data = {
            headers: result.data.headers,
            rows: result.data.rows,
            fileName: file.name
          };
          setConfidence(result.confidence || null);
          setRawText(result.rawText || '');
        } else {
          throw new Error(result.error || 'OCR extraction failed');
        }
      } else {
        // Use local extraction for other file types
        const progressInterval = setInterval(() => {
          setProgress(prev => Math.min(prev + 10, 90));
        }, 200);

        data = await fileExtractor.extractData(file);
        
        clearInterval(progressInterval);
        setProgress(100);
      }
      
      setExtractedData(data);
      
      toast({
        title: "Success!",
        description: `Data extracted successfully${confidence ? ` with ${confidence.toFixed(1)}% confidence` : ''}`,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process file');
      toast({
        title: "Error",
        description: err instanceof Error ? err.message : "Failed to extract data from file.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const downloadExcel = () => {
    if (extractedData) {
      const fileName = `extracted_${file?.name.split('.')[0]}_${Date.now()}.xlsx`;
      fileExtractor.exportToExcel(extractedData, fileName);
      
      toast({
        title: "Downloaded!",
        description: "Excel file has been downloaded successfully.",
      });
    }
  };

  const clearFile = () => {
    setFile(null);
    setExtractedData(null);
    setError(null);
    setProgress(0);
    setConfidence(null);
    setRawText('');
  };

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-2xl font-bold text-foreground">Upload Attendance Sheet</h2>
              <Zap className="w-5 h-5 text-yellow-500" />
            </div>
            <p className="text-muted-foreground">
              Upload your attendance sheet - powered by Google Vision AI for accurate OCR
            </p>
          </div>

          {/* Upload Area */}
          {!file ? (
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary transition-colors cursor-pointer"
            >
              <input
                type="file"
                id="file-upload"
                className="hidden"
                accept=".xlsx,.xls,.csv,.pdf,.doc,.docx,.jpg,.jpeg,.png,.gif,.bmp"
                onChange={handleFileSelect}
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <p className="text-lg font-medium text-foreground mb-2">
                  Drop your file here or click to browse
                </p>
                <p className="text-sm text-muted-foreground mb-2">
                  Supports: Excel, CSV, PDF, Word, Images (JPG, PNG, etc.)
                </p>
                <p className="text-xs text-blue-500 flex items-center justify-center gap-1">
                  <Zap className="w-3 h-3" />
                  Images processed with Google Vision AI
                </p>
              </label>
            </div>
          ) : (
            <div className="space-y-4">
              {/* File Info */}
              <div className="flex items-center justify-between p-4 bg-secondary rounded-lg">
                <div className="flex items-center gap-3">
                  <FileText className="w-8 h-8 text-primary" />
                  <div>
                    <p className="font-medium text-foreground">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {(file.size / 1024).toFixed(2)} KB
                      {file.type.startsWith('image/') && (
                        <span className="ml-2 text-blue-500">• Google Vision AI</span>
                      )}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={clearFile}>
                  <X className="w-4 h-4" />
                </Button>
              </div>

              {/* Processing Progress */}
              {isProcessing && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">
                      Processing with Google Vision AI...
                    </span>
                    <span className="text-muted-foreground">{progress}%</span>
                  </div>
                  <Progress value={progress} className="w-full" />
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="flex items-center gap-2 p-4 bg-destructive/10 text-destructive rounded-lg">
                  <AlertCircle className="w-5 h-5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">Error</p>
                    <p className="text-xs">{error}</p>
                  </div>
                </div>
              )}

              {/* Success Message with Confidence */}
              {extractedData && (
                <div className="flex items-center gap-2 p-4 bg-green-500/10 text-green-600 dark:text-green-400 rounded-lg">
                  <CheckCircle className="w-5 h-5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      Data extracted successfully! Found {extractedData.rows.length} rows.
                    </p>
                    {confidence !== null && (
                      <p className="text-xs mt-1">
                        Confidence: {confidence.toFixed(1)}%
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Raw Text Preview (collapsible) */}
              {rawText && (
                <details className="border border-border rounded-lg overflow-hidden">
                  <summary className="bg-secondary p-3 cursor-pointer hover:bg-secondary/80">
                    <span className="font-medium text-sm">View Raw Extracted Text</span>
                  </summary>
                  <div className="p-4 max-h-40 overflow-y-auto bg-muted/50">
                    <pre className="text-xs whitespace-pre-wrap font-mono">{rawText}</pre>
                  </div>
                </details>
              )}

              {/* Data Preview */}
              {extractedData && (
                <div className="border border-border rounded-lg overflow-hidden">
                  <div className="bg-secondary p-3 border-b border-border">
                    <h3 className="font-medium text-foreground">Data Preview</h3>
                  </div>
                  <div className="overflow-x-auto max-h-96">
                    <table className="w-full">
                      <thead className="bg-secondary sticky top-0">
                        <tr>
                          {extractedData.headers.map((header, index) => (
                            <th
                              key={index}
                              className="px-4 py-2 text-left text-sm font-medium text-foreground border-b border-border"
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {extractedData.rows.slice(0, 10).map((row, rowIndex) => (
                          <tr key={rowIndex} className="border-b border-border hover:bg-secondary/50">
                            {row.map((cell, cellIndex) => (
                              <td
                                key={cellIndex}
                                className="px-4 py-2 text-sm text-foreground"
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {extractedData.rows.length > 10 && (
                    <div className="p-3 bg-secondary text-center text-sm text-muted-foreground">
                      Showing 10 of {extractedData.rows.length} rows
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3">
                {!extractedData ? (
                  <Button
                    onClick={processFile}
                    disabled={isProcessing}
                    className="flex-1"
                  >
                    {isProcessing ? "Processing..." : "Extract Data"}
                  </Button>
                ) : (
                  <>
                    <Button
                      onClick={downloadExcel}
                      className="flex-1 gap-2"
                      variant="default"
                    >
                      <Download className="w-4 h-4" />
                      Download Excel
                    </Button>
                    <Button
                      onClick={processFile}
                      variant="outline"
                      className="gap-2"
                    >
                      Re-process
                    </Button>
                  </>
                )}
                <Button onClick={clearFile} variant="outline">
                  Clear
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Instructions Card */}
      <Card className="p-6 bg-gradient-to-br from-blue-500/5 to-purple-500/5 border-blue-500/20">
        <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <Zap className="w-5 h-5 text-blue-500" />
          How It Works
        </h3>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>• Configure your Google Vision API key above (one-time setup)</li>
          <li>• Upload attendance sheets in any format</li>
          <li>• Images are processed using Google's advanced OCR technology</li>
          <li>• Review extracted data with confidence scores</li>
          <li>• Download as Excel file with one click</li>
          <li>• Supports handwritten text and complex layouts</li>
        </ul>
      </Card>
    </div>
  );
};

export default UploadSection;