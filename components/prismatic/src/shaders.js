export const vertexShader = /* glsl */ `
  varying vec2 vUv;
  varying vec2 vScreen;

  uniform vec2 uCoverScale;

  void main() {
    // Remap the plane uv so the texture covers the plane like object-fit: cover
    vUv = (uv - 0.5) * uCoverScale + 0.5;
    vScreen = uv;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  uniform sampler2D uImage;
  uniform vec2 uImageSize;
  uniform float uBlurRadius;
  uniform float uBlurZone;
  uniform float uAberration;
  uniform float uClampEdges;
  uniform vec2 uCoverScale;

  varying vec2 vUv;
  varying vec2 vScreen;

  const int SAMPLES = 16;
  const float GOLDEN_ANGLE = 2.39996323;

  // Per-channel offset sample: the red channel is pulled one way, blue the other.
  vec3 splitColor(vec2 pixel, vec2 shift, float lod) {
    vec2 uv = pixel / uImageSize;

    float r = textureLod(uImage, uv + shift / uImageSize, lod).r;
    float g = textureLod(uImage, uv, lod).g;
    float b = textureLod(uImage, uv - shift / uImageSize, lod).b;

    return vec3(r, g, b);
  }

  // Alpha fades the image out as it approaches the edge of its own plane, so the
  // blurred edge never shows a hard cut. uClampEdges pushes the falloff outward.
  float edgeMask(vec2 pixel, float radius) {
    // Distance to the nearest edge of the image, measured in image pixels
    vec2 edge = min(pixel, uImageSize - pixel);
    float distanceToEdge = min(edge.x, edge.y);

    return smoothstep(0.0, max(radius, 0.0001), distanceToEdge);
  }

  // Vogel-disc progressive blur: a fixed number of taps spread over a disc that
  // grows with sqrt(progress), each weighted so the centre stays sharp.
  vec3 blurredColor(vec2 pixel, float blurRadius, vec2 shift) {
    vec3 color = vec3(0.0);
    float totalWeight = 0.0;

    for (int i = 0; i < SAMPLES; i++) {
      float progress = float(i) / float(SAMPLES - 1);
      float angle = float(i) * GOLDEN_ANGLE;
      float radius = sqrt(progress) * blurRadius;

      vec2 samplePixel = pixel + vec2(cos(angle), sin(angle)) * radius;

      float weight = exp(-2.0 * progress);

      color += splitColor(samplePixel, shift, 0.0) * weight;
      totalWeight += weight;
    }

    return color / totalWeight;
  }

  void main() {
    // Padding widens the sampled image so the blur has data to reach into at the edges.
    float padding = uBlurRadius * (1.0 - uClampEdges);

    vec2 pixel = vUv * (uImageSize + 2.0 * padding) - padding;

    // The lens is strongest at the top and bottom of the viewport, and clear in the middle.
    float edgeDistance = min(vScreen.y, 1.0 - vScreen.y);
    float effectStrength = 1.0 - smoothstep(0.0, uBlurZone, edgeDistance);
    effectStrength *= effectStrength;

    float blurRadius = uBlurRadius * effectStrength;
    vec2 aberrationShift = normalize(vScreen - 0.5 + 0.0001) * uAberration * effectStrength;

    vec3 sharp = splitColor(pixel, aberrationShift, 0.0);
    float sharpAlpha = edgeMask(pixel, 0.5);

    vec3 color;
    float alpha;

    if (blurRadius > 0.1) {
      vec3 blurred = blurredColor(pixel, blurRadius, aberrationShift);
      float t = smoothstep(0.0, 2.0, blurRadius);

      color = mix(sharp, blurred, t);
      alpha = mix(sharpAlpha, edgeMask(pixel, mix(blurRadius * 0.6, 0.5, uClampEdges)), t);
    } else {
      color = sharp;
      alpha = sharpAlpha;
    }

    gl_FragColor = vec4(color, alpha);

    #include <colorspace_fragment>
  }
`;
