import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Target, BarChart3, Box, Rulers } from 'lucide-react';

const ResultsSection = ({ results, points }) => {
  if (!results || points.length === 0) {
    return (
      <div className="space-y-6">
        <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-slate-800 flex items-center space-x-2">
              <Target className="h-5 w-5 text-blue-600" />
              <span>Calculation Results</span>
            </CardTitle>
            <CardDescription>
              Results will appear here when you add 3D points
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center h-64 text-slate-400">
              <div className="text-center">
                <BarChart3 className="h-16 w-16 mx-auto mb-4 text-slate-300" />
                <p className="text-lg font-medium">No points added yet</p>
                <p className="text-sm">Add some 3D coordinates to see the centroid calculation</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { centroid, stats } = results;

  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-slate-800 flex items-center space-x-2">
            <Target className="h-5 w-5 text-blue-600" />
            <span>Centroid Results</span>
          </CardTitle>
          <CardDescription>
            Center point calculated from {points.length} coordinates
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center space-x-2">
              <Box className="h-5 w-5" />
              <span>Center Coordinates</span>
            </h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <Badge variant="outline" className="mb-2 text-red-600 border-red-200">X</Badge>
                <p className="text-2xl font-bold text-slate-800">{centroid.x.toFixed(4)}</p>
              </div>
              <div className="text-center">
                <Badge variant="outline" className="mb-2 text-green-600 border-green-200">Y</Badge>
                <p className="text-2xl font-bold text-slate-800">{centroid.y.toFixed(4)}</p>
              </div>
              <div className="text-center">
                <Badge variant="outline" className="mb-2 text-blue-600 border-blue-200">Z</Badge>
                <p className="text-2xl font-bold text-slate-800">{centroid.z.toFixed(4)}</p>
              </div>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center space-x-2">
              <Rulers className="h-5 w-5" />
              <span>Statistics</span>
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Total Points</span>
                <Badge variant="secondary">{stats.totalPoints}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">X Range</span>
                <span className="font-mono text-slate-800">{stats.ranges.x.min.toFixed(2)} to {stats.ranges.x.max.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Y Range</span>
                <span className="font-mono text-slate-800">{stats.ranges.y.min.toFixed(2)} to {stats.ranges.y.max.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Z Range</span>
                <span className="font-mono text-slate-800">{stats.ranges.z.min.toFixed(2)} to {stats.ranges.z.max.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Bounding Volume</span>
                <span className="font-mono text-slate-800">{stats.boundingVolume.toFixed(2)} cubic units</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ResultsSection;