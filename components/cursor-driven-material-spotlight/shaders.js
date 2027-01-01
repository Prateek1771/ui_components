export const vertexPars = /* glsl */ `
  varying vec3 vWPos;
`;

export const vertexMain = /* glsl */ `
  vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
`;

export const fragmentPars = /* glsl */ `
  uniform vec3 uHitPoint;
  uniform float uActive;
  uniform float uRadius;
  uniform float uSoftness;

  varying vec3 vWPos;
`;

export const fragmentMain = /* glsl */ `
  float roughnessFactor = roughness;

  float d = distance(vWPos, uHitPoint);
  float mask = 1.0 - smoothstep(uRadius, uRadius + uSoftness, d);
  mask *= uActive;

  roughnessFactor = mix(0.95, 0.45, mask);
  diffuseColor.rgb *= mix(1.0, 0.5, mask);
`;
