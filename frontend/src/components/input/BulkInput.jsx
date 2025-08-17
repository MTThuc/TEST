import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { useToast } from '../../hooks/use-toast';
import { Upload, FileText } from 'lucide-react';

const BulkInput = ({ onPointsUpdate }) => {
  const [bulkText, setBulkText] = useState('');
  const { toast } = useToast();

  const parseBulkInput = () => {
    if (!bulkText.trim()) {
      toast({
        title: "No Input",
        description: "Please enter some coordinates to parse",
        variant: "destructive"
      });
      return;
    }

    try {
      const lines = bulkText.trim().split('\n');
      const points = [];
      const errors = [];

      lines.forEach((line, index) => {
        const trimmedLine = line.trim();
        if (trimmedLine === '') return;

        // Support various formats: "x,y,z" or "x y z" or "x\tx\tz"
        const coords = trimmedLine.split(/[,\s\t]+/).map(s => s.trim()).filter(s => s !== '');
        
        if (coords.length !== 3) {
          errors.push(`Line ${index + 1}: Expected 3 coordinates, got ${coords.length}`);
          return;
        }

        const [x, y, z] = coords.map(parseFloat);
        
        if (isNaN(x) || isNaN(y) || isNaN(z)) {
          errors.push(`Line ${index + 1}: Invalid numeric values`);
          return;
        }

        points.push({ x, y, z, id: Date.now() + index });
      });

      if (errors.length > 0) {
        toast({
          title: "Parsing Errors",
          description: `${errors.length} lines had errors. Check format: each line should have 3 numbers separated by commas, spaces, or tabs.`,
          variant: "destructive"
        });
        return;
      }

      if (points.length === 0) {
        toast({
          title: "No Valid Points",
          description: "No valid 3D coordinates found in the input",
          variant: "destructive"
        });
        return;
      }

      onPointsUpdate(points);
      setBulkText('');
      
      toast({
        title: "Points Added",
        description: `Successfully added ${points.length} points`,
      });

    } catch (error) {
      toast({
        title: "Parse Error",
        description: "Error parsing the input. Please check the format.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="bulk-input" className="text-sm font-medium text-slate-700">
          Bulk Coordinates Input
        </Label>
        <p className="text-xs text-slate-500 mb-3">
          Enter one point per line. Supported formats: "1,2,3" or "1 2 3" or "1	2	3"
        </p>
        <Textarea
          id="bulk-input"
          placeholder="1.5, 2.0, 3.2&#10;4.1, 5.3, 6.0&#10;7.8, 8.2, 9.1"
          value={bulkText}
          onChange={(e) => setBulkText(e.target.value)}
          className="min-h-[200px] font-mono text-sm focus:ring-2 focus:ring-blue-500"
        />
      </div>
      
      <div className="flex space-x-3">
        <Button 
          onClick={parseBulkInput}
          className="flex-1 bg-green-600 hover:bg-green-700 text-white transition-all duration-200 transform hover:scale-[1.02]"
          size="lg"
        >
          <Upload className="h-4 w-4 mr-2" />
          Process Points
        </Button>
        <Button 
          variant="outline" 
          onClick={() => setBulkText('')}
          size="lg"
        >
          Clear
        </Button>
      </div>
    </div>
  );
};

export default BulkInput;