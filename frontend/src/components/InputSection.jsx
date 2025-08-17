import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import ManualInput from './input/ManualInput';
import BulkInput from './input/BulkInput';
import FileInput from './input/FileInput';
import PointsList from './PointsList';

const InputSection = ({ onPointsUpdate, points }) => {
  return (
    <div className="space-y-6">
      <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-slate-800">Input 3D Points</CardTitle>
          <CardDescription>
            Enter your 3D coordinates using any of the methods below
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="manual" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="manual" className="text-sm">Manual Entry</TabsTrigger>
              <TabsTrigger value="bulk" className="text-sm">Bulk Input</TabsTrigger>
              <TabsTrigger value="file" className="text-sm">File Upload</TabsTrigger>
            </TabsList>
            
            <TabsContent value="manual">
              <ManualInput onPointsUpdate={onPointsUpdate} points={points} />
            </TabsContent>
            
            <TabsContent value="bulk">
              <BulkInput onPointsUpdate={onPointsUpdate} />
            </TabsContent>
            
            <TabsContent value="file">
              <FileInput onPointsUpdate={onPointsUpdate} />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {points.length > 0 && (
        <PointsList points={points} onPointsUpdate={onPointsUpdate} />
      )}
    </div>
  );
};

export default InputSection;