export const calculateCentroid = (points) => {
  if (!points || points.length === 0) {
    return null;
  }

  // Calculate centroid (average coordinates)
  const sumX = points.reduce((sum, point) => sum + point.x, 0);
  const sumY = points.reduce((sum, point) => sum + point.y, 0);
  const sumZ = points.reduce((sum, point) => sum + point.z, 0);

  const centroid = {
    x: sumX / points.length,
    y: sumY / points.length,
    z: sumZ / points.length
  };

  // Calculate ranges for each axis
  const xValues = points.map(p => p.x);
  const yValues = points.map(p => p.y);
  const zValues = points.map(p => p.z);

  const ranges = {
    x: {
      min: Math.min(...xValues),
      max: Math.max(...xValues)
    },
    y: {
      min: Math.min(...yValues),
      max: Math.max(...yValues)
    },
    z: {
      min: Math.min(...zValues),
      max: Math.max(...zValues)
    }
  };

  // Calculate bounding box volume
  const width = ranges.x.max - ranges.x.min;
  const height = ranges.y.max - ranges.y.min;
  const depth = ranges.z.max - ranges.z.min;
  const boundingVolume = width * height * depth;

  // Calculate average distance from centroid
  const distances = points.map(point => {
    const dx = point.x - centroid.x;
    const dy = point.y - centroid.y;
    const dz = point.z - centroid.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  });

  const averageDistance = distances.reduce((sum, d) => sum + d, 0) / distances.length;
  const maxDistance = Math.max(...distances);

  const stats = {
    totalPoints: points.length,
    ranges,
    boundingVolume: boundingVolume || 0,
    averageDistanceFromCenter: averageDistance,
    maxDistanceFromCenter: maxDistance
  };

  return {
    centroid,
    stats
  };
};