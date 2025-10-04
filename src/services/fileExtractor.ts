// src/services/fileExtractor.ts
export interface ExtractedData {
  headers: string[];
  rows: string[][];
  rawText?: string;
  confidence?: number;
}

class FileExtractorService {
  async extractData(file: File): Promise<ExtractedData> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = (e) => {
        try {
          const text = e.target?.result as string;
          
          // Simple CSV parsing logic
          const lines = text.split('\n').filter(line => line.trim());
          if (lines.length === 0) {
            reject(new Error('No data found in file'));
            return;
          }
          
          const headers = lines[0].split(',').map(header => header.trim());
          const rows = lines.slice(1).map(line => 
            line.split(',').map(cell => cell.trim())
          );
          
          resolve({
            headers,
            rows,
            rawText: text
          });
        } catch (error) {
          reject(new Error('Failed to parse file data'));
        }
      };
      
      reader.onerror = () => {
        reject(new Error('Failed to read file'));
      };
      
      reader.readAsText(file);
    });
  }

  exportToExcel(data: ExtractedData, fileName: string) {
    // Create CSV content
    const csvContent = [
      data.headers.join(','),
      ...data.rows.map(row => row.join(','))
    ].join('\n');
    
    // Create and download file
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `${fileName}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}

export const fileExtractor = new FileExtractorService();
