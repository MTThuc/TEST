import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useToast } from '../../hooks/use-toast';
import { Plus, Save } from 'lucide-react';

const ManualInput = ({ onPointsUpdate, points }) => {
  const [currentPoint, setCurrentPoint] = useState({ x: '', y: '', z: '' });
  const { toast } = useToast();

  const handleInputChange = (coordinate, value) => {
    setCurrentPoint(prev => ({
      ...prev,
      [coordinate]: value
    }));
  };

  const addPoint = () => {
    const { x, y, z } = currentPoint;
    
    if (x === '' || y === '' || z === '') {
      toast({
        title: "Invalid Input",
        description: "Please enter values for all three coordinates (X, Y, Z)",
        variant: "destructive"
      });
      return;
    }

    const numX = parseFloat(x);
    const numY = parseFloat(y);
    const numZ = parseFloat(z);

    if (isNaN(numX) || isNaN(numY) || isNaN(numZ)) {
      toast({
        title: "Invalid Numbers",
        description: "Please enter valid numeric values for coordinates",
        variant: "destructive"
      });
      return;
    }

    const newPoint = { x: numX, y: numY, z: numZ, id: Date.now() };
    const updatedPoints = [...points, newPoint];
    onPointsUpdate(updatedPoints);
    
    setCurrentPoint({ x: '', y: '', z: '' });
    
    toast({
      title: "Point Added",
      description: `Added point (${numX}, ${numY}, ${numZ})`,
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addPoint();
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="x-coord" className="text-sm font-medium text-slate-700">
            X Coordinate
          </Label>
          <Input
            id="x-coord"
            type="number"
            step="any"
            placeholder="0.00"
            value={currentPoint.x}
            onChange={(e) => handleInputChange('x', e.target.value)}
            onKeyPress={handleKeyPress}
            className="focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="y-coord" className="text-sm font-medium text-slate-700">
            Y Coordinate
          </Label>
          <Input
            id="y-coord"
            type="number"
            step="any"
            placeholder="0.00"
            value={currentPoint.y}
            onChange={(e) => handleInputChange('y', e.target.value)}
            onKeyPress={handleKeyPress}
            className="focus:ring-2 focus:ring-green-500"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="z-coord" className="text-sm font-medium text-slate-700">
            Z Coordinate
          </Label>
          <Input
            id="z-coord"
            type="number"
            step="any"
            placeholder="0.00"
            value={currentPoint.z}
            onChange={(e) => handleInputChange('z', e.target.value)}
            onKeyPress={handleKeyPress}
            className="focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
      
      <Button 
        onClick={addPoint}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white transition-all duration-200 transform hover:scale-[1.02]"
        size="lg"
      >
        <Plus className="h-4 w-4 mr-2" />
        Add Point
      </Button>
    </div>
  );
};

export default ManualInput;