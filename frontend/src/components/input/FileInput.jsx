import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useToast } from '../../hooks/use-toast';
import { Upload, FileText, Download } from 'lucide-react';

const FileInput = ({ onPointsUpdate }) => {
  const [dragActive, setDragActive] = useState(false);
  const { toast } = useToast();

  const handleFile = async (file) => {
    if (!file) return;

    const validTypes = ['.txt', '.csv', '.dat'];
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
    
    if (!validTypes.includes(fileExtension)) {
      toast({
        title: "Invalid File Type",
        description: "Please upload a .txt, .csv, or .dat file",
        variant: "destructive"
      });
      return;
    }

    try {
      const text = await file.text();
      const lines = text.trim().split('\n');
      const points = [];
      const errors = [];

      lines.forEach((line, index) => {
        const trimmedLine = line.trim();
        if (trimmedLine === '' || trimmedLine.startsWith('#') || trimmedLine.toLowerCase().includes('x')) return; // Skip empty lines, comments, and headers

        const coords = trimmedLine.split(/[,;\s\t]+/).map(s => s.trim()).filter(s => s !== '');
        
        if (coords.length < 3) {
          errors.push(`Line ${index + 1}: Expected at least 3 coordinates`);
          return;
        }

        const [x, y, z] = coords.slice(0, 3).map(parseFloat);
        
        if (isNaN(x) || isNaN(y) || isNaN(z)) {
          errors.push(`Line ${index + 1}: Invalid numeric values`);
          return;
        }

        points.push({ x, y, z, id: Date.now() + index });
      });

      if (errors.length > 0 && points.length === 0) {
        toast({
          title: "File Parsing Failed",
          description: `Could not parse any valid points. Check file format.`,
          variant: "destructive"
        });
        return;
      }

      if (points.length === 0) {
        toast({
          title: "No Points Found",
          description: "No valid 3D coordinates found in the file",
          variant: "destructive"
        });
        return;
      }

      onPointsUpdate(points);
      
      toast({
        title: "File Uploaded",
        description: `Successfully loaded ${points.length} points from ${file.name}${errors.length > 0 ? ` (${errors.length} lines skipped)` : ''}`,
      });

    } catch (error) {
      toast({
        title: "File Read Error",
        description: "Error reading the file. Please try again.",
        variant: "destructive"
      });
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      handleFile(files[0]);
    }
  };

  const downloadSample = () => {
    const sampleData = `# Sample 3D Points File
# Format: X, Y, Z (one point per line)
1.0, 2.0, 3.0
4.5, 5.2, 6.8
7.1, 8.0, 9.3
10.2, 11.5, 12.1
-1.5, -2.3, 4.7`;

    const blob = new Blob([sampleData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample_points.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Sample Downloaded",
      description: "Sample file downloaded successfully",
    });
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label className="text-sm font-medium text-slate-700">
          Upload Coordinates File
        </Label>
        <p className="text-xs text-slate-500">
          Supported formats: .txt, .csv, .dat (with X, Y, Z coordinates per line)
        </p>
      </div>

      <div 
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
          dragActive 
            ? 'border-blue-400 bg-blue-50' 
            : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <FileText className="h-12 w-12 text-slate-400 mx-auto mb-4" />
        <p className="text-lg font-medium text-slate-700 mb-2">
          {dragActive ? 'Drop your file here' : 'Drag and drop your file here'}
        </p>
        <p className="text-sm text-slate-500 mb-4">or</p>
        
        <Input
          type="file"
          accept=".txt,.csv,.dat"
          onChange={(e) => e.target.files && handleFile(e.target.files[0])}
          className="hidden"
          id="file-upload"
        />
        <Label htmlFor="file-upload">
          <Button 
            type="button"
            variant="outline" 
            className="cursor-pointer hover:bg-slate-100 transition-all duration-200"
            size="lg"
          >
            <Upload className="h-4 w-4 mr-2" />
            Choose File
          </Button>
        </Label>
      </div>

      <Button 
        variant="outline" 
        onClick={downloadSample}
        className="w-full border-green-200 text-green-700 hover:bg-green-50 transition-all duration-200"
      >
        <Download className="h-4 w-4 mr-2" />
        Download Sample File
      </Button>
    </div>
  );
};

export default FileInput;