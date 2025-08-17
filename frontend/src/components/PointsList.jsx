import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { ScrollArea } from './ui/scroll-area';
import { Trash2, Download, RotateCcw } from 'lucide-react';
import { useToast } from '../hooks/use-toast';

const PointsList = ({ points, onPointsUpdate }) => {
  const { toast } = useToast();

  const removePoint = (pointId) => {
    const updatedPoints = points.filter(point => point.id !== pointId);
    onPointsUpdate(updatedPoints);
    
    toast({
      title: "Point Removed",
      description: "Point has been removed from the list",
    });
  };

  const clearAllPoints = () => {
    onPointsUpdate([]);
    
    toast({
      title: "All Points Cleared",
      description: "All points have been removed",
    });
  };

  const exportPoints = () => {
    const csvContent = points.map(point => `${point.x},${point.y},${point.z}`).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'exported_points.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast({
      title: "Points Exported",
      description: `Exported ${points.length} points to CSV file`,
    });
  };

  return (
    <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-lg font-semibold text-slate-800">
              Points List
            </CardTitle>
            <CardDescription>
              <Badge variant="secondary" className="mt-1">
                {points.length} point{points.length !== 1 ? 's' : ''}
              </Badge>
            </CardDescription>
          </div>
          <div className="flex space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={exportPoints}
              className="text-green-600 border-green-200 hover:bg-green-50"
            >
              <Download className="h-4 w-4 mr-1" />
              Export
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={clearAllPoints}
              className="text-red-600 border-red-200 hover:bg-red-50"
            >
              <RotateCcw className="h-4 w-4 mr-1" />
              Clear All
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-64">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-16">#</TableHead>
                <TableHead className="text-red-600">X</TableHead>
                <TableHead className="text-green-600">Y</TableHead>
                <TableHead className="text-blue-600">Z</TableHead>
                <TableHead className="w-16"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {points.map((point, index) => (
                <TableRow key={point.id} className="hover:bg-slate-50 transition-colors">
                  <TableCell className="font-medium text-slate-500">
                    {index + 1}
                  </TableCell>
                  <TableCell className="font-mono text-slate-800">
                    {point.x.toFixed(4)}
                  </TableCell>
                  <TableCell className="font-mono text-slate-800">
                    {point.y.toFixed(4)}
                  </TableCell>
                  <TableCell className="font-mono text-slate-800">
                    {point.z.toFixed(4)}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removePoint(point.id)}
                      className="text-red-500 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default PointsList;