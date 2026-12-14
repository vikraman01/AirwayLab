function radiusProfile(points) {
  if (!Array.isArray(points) || points.length < 2) {
    throw new TypeError("A radius profile requires at least two centerline points.");
  }
  const cumulative = [0];
  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1];
    const b = points[i];
    const segmentLength = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    cumulative.push(cumulative[i - 1] + segmentLength);
  }
  const totalLength = cumulative[cumulative.length - 1];
  if (!(totalLength > 0)) throw new Error("Centerline points must span a positive distance.");
  for (const [index, point] of points.entries()) {
    if (!Number.isFinite(point[3]) || point[3] <= 0) {
      throw new RangeError(`Point ${index} must have a finite positive radius.`);
    }
  }
  return { cumulative, totalLength };
}

function sampleRadius(points, profile, u) {
  const clamped = Math.max(0, Math.min(1, u));
  const target = clamped * profile.totalLength;
  for (let i = 1; i < profile.cumulative.length; i += 1) {
    if (target <= profile.cumulative[i] || i === profile.cumulative.length - 1) {
      const start = profile.cumulative[i - 1];
      const span = profile.cumulative[i] - start;
      const fraction = span > 0 ? (target - start) / span : 0;
      const from = points[i - 1][3];
      const to = points[i][3];
      return from + (to - from) * Math.max(0, Math.min(1, fraction));
    }
  }
  return points[points.length - 1][3];
}

/** Interpolate a centerline radius by cumulative centerline distance. */
export function interpolateRadius(points, u) {
  return sampleRadius(points, radiusProfile(points), u);
}

/**
 * Build a tube whose radius follows the four-value centerline points
 * [x, y, z, radius]. THREE is supplied by the caller to keep this module
 * testable without loading WebGL or the Three.js runtime in Node.
 */
export function createVariableRadiusTubeGeometry(THREE, curve, points, radialSegments = 16) {
  if (!THREE?.BufferGeometry || !THREE?.Float32BufferAttribute || !THREE?.Vector3) {
    throw new TypeError("A compatible Three.js namespace is required.");
  }
  if (!Number.isInteger(radialSegments) || radialSegments < 3) {
    throw new RangeError("radialSegments must be an integer of at least 3.");
  }

  const profile = radiusProfile(points);
  const tubularSegments = Math.max(48, (points.length - 1) * 24);
  const frames = curve.computeFrenetFrames(tubularSegments, false);
  const positions = [];
  const indices = [];

  for (let i = 0; i <= tubularSegments; i += 1) {
    const u = i / tubularSegments;
    const center = curve.getPointAt(u);
    const radius = sampleRadius(points, profile, u);
    const normal = frames.normals[i];
    const binormal = frames.binormals[i];

    for (let j = 0; j <= radialSegments; j += 1) {
      const angle = (j / radialSegments) * Math.PI * 2;
      const radial = normal.clone()
        .multiplyScalar(Math.cos(angle))
        .addScaledVector(binormal, Math.sin(angle))
        .normalize();
      const vertex = center.clone().addScaledVector(radial, radius);
      positions.push(vertex.x, vertex.y, vertex.z);
    }
  }

  const ringSize = radialSegments + 1;
  for (let i = 0; i < tubularSegments; i += 1) {
    for (let j = 0; j < radialSegments; j += 1) {
      const a = ringSize * i + j;
      const b = ringSize * (i + 1) + j;
      const c = ringSize * (i + 1) + j + 1;
      const d = ringSize * i + j + 1;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}
