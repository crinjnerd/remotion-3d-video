import {
  BoxGeometry,
  CapsuleGeometry,
  ConeGeometry,
  CylinderGeometry,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  SphereGeometry,
  TorusGeometry,
} from 'three';

const standardMatCache = new Map<string, MeshStandardMaterial>();
const transparentStandardMatCache = new Map<string, MeshStandardMaterial>();
const flatStandardMatCache = new Map<string, MeshStandardMaterial>();
const basicMatCache = new Map<string, MeshBasicMaterial>();
const physicalMatCache = new Map<string, MeshPhysicalMaterial>();

/**
 * Pooled MeshStandardMaterial cache keyed by color/roughness/metalness.
 * Eliminates hundreds of duplicate shader uniform instances across characters & props.
 */
export function getStandardMat(
  color: string,
  roughness = 0.48,
  metalness = 0.02
): MeshStandardMaterial {
  const key = `${color}|${roughness.toFixed(3)}|${metalness.toFixed(3)}`;
  let mat = standardMatCache.get(key);
  if (!mat) {
    mat = new MeshStandardMaterial({ color, roughness, metalness });
    standardMatCache.set(key, mat);
  }
  return mat;
}

export function getFlatStandardMat(
  color: string,
  roughness = 0.55
): MeshStandardMaterial {
  const key = `${color}|${roughness.toFixed(3)}`;
  let mat = flatStandardMatCache.get(key);
  if (!mat) {
    mat = new MeshStandardMaterial({
      color,
      roughness,
      flatShading: true,
    });
    flatStandardMatCache.set(key, mat);
  }
  return mat;
}

export function getTransparentStandardMat(
  color: string,
  roughness: number,
  opacity: number
): MeshStandardMaterial {
  const key = `${color}|${roughness.toFixed(3)}|${opacity.toFixed(3)}`;
  let mat = transparentStandardMatCache.get(key);
  if (!mat) {
    mat = new MeshStandardMaterial({
      color,
      roughness,
      transparent: true,
      opacity,
    });
    transparentStandardMatCache.set(key, mat);
  }
  return mat;
}

export function getBasicMat(
  color: string,
  opacity = 1,
  toneMapped = false
): MeshBasicMaterial {
  const key = `${color}|${opacity.toFixed(3)}|${toneMapped ? 1 : 0}`;
  let mat = basicMatCache.get(key);
  if (!mat) {
    mat = new MeshBasicMaterial({
      color,
      transparent: opacity < 0.999,
      opacity,
      toneMapped,
    });
    basicMatCache.set(key, mat);
  }
  return mat;
}

/**
 * Pooled glossy MeshPhysicalMaterial reserved for high-specularity chibi eyes.
 */
export function getEyePhysicalMat(
  color: string,
  roughness: number,
  metalness: number,
  clearcoat: number,
  clearcoatRoughness: number
): MeshPhysicalMaterial {
  const key = `${color}|${roughness.toFixed(3)}|${metalness.toFixed(3)}|${clearcoat.toFixed(2)}|${clearcoatRoughness.toFixed(3)}`;
  let mat = physicalMatCache.get(key);
  if (!mat) {
    mat = new MeshPhysicalMaterial({
      color,
      roughness,
      metalness,
      clearcoat,
      clearcoatRoughness,
    });
    physicalMatCache.set(key, mat);
  }
  return mat;
}

/**
 * Shared unit and character geometries (created once per module load, reused across all characters).
 */
export const SHARED_GEO = {
  unitSphereMed: new SphereGeometry(1, 20, 16),
  unitSphereSm: new SphereGeometry(1, 16, 12),
  unitSphereTiny: new SphereGeometry(1, 10, 8),

  // ChibiCharacter geometries
  chibiHead: new SphereGeometry(0.82, 32, 28),
  chibiHand: new SphereGeometry(0.165, 16, 14),
  chibiLegUnit: new CylinderGeometry(0.15, 0.122, 1, 16),
  chibiLegCuff: new TorusGeometry(0.12, 0.03, 8, 16),
  chibiSneakerCollar: new TorusGeometry(0.112, 0.032, 8, 16),
  chibiTorso: new CapsuleGeometry(0.4, 0.26, 12, 22),
  chibiHemHoodie: new TorusGeometry(0.36, 0.072, 10, 22),
  chibiHemShirt: new TorusGeometry(0.36, 0.052, 10, 22),
  chibiHoodCowl: new TorusGeometry(0.34, 0.095, 10, 22),
  chibiShirtCollar: new TorusGeometry(0.26, 0.048, 10, 20),
  chibiDrawstring: new CapsuleGeometry(0.02, 0.19, 6, 8),
  chibiAglet: new SphereGeometry(0.029, 8, 8),

  // Eye geometries
  eyeScleraFull: new SphereGeometry(1, 20, 18),
  eyeScleraFrontHemi: new SphereGeometry(1, 28, 20, 0, Math.PI, 0, Math.PI),
  eyeScleraBackCap: new SphereGeometry(1, 14, 10, 0, Math.PI, 0, Math.PI),
  eyeIrisDisk: new SphereGeometry(1, 20, 18),
  eyeCatchlight1: new SphereGeometry(0.044, 12, 10),
  eyeCatchlight2: new SphereGeometry(0.024, 10, 8),
  eyeCatchlight3: new SphereGeometry(0.013, 8, 8),
  eyeUpperLidShell: new SphereGeometry(1, 22, 12, 0, Math.PI * 2, 0, Math.PI / 2),
  eyeLowerLidShell: new SphereGeometry(
    1,
    22,
    12,
    0,
    Math.PI * 2,
    Math.PI / 2,
    Math.PI / 2
  ),
  eyeUpperLashThin: new TorusGeometry(1.0, 0.068, 8, 22, Math.PI * 0.88),
  eyeUpperLashThick: new TorusGeometry(1.0, 0.092, 8, 22, Math.PI * 0.88),
  eyeLowerRim: new TorusGeometry(1.0, 0.042, 6, 18, Math.PI * 0.76),
  eyelash1: new CapsuleGeometry(0.014, 0.08, 4, 8),
  eyelash2: new CapsuleGeometry(0.012, 0.068, 4, 8),
  eyelash3: new CapsuleGeometry(0.011, 0.056, 4, 8),

  // Mouth geometries
  mouthFlat: new CapsuleGeometry(0.021, 0.14, 8, 12),
  mouthSmileArc: new TorusGeometry(0.095, 0.02, 10, 20, Math.PI * 0.72),
  mouthSmileCap: new SphereGeometry(0.02, 8, 8),
  mouthWideSmileArc: new TorusGeometry(0.28, 0.012, 10, 28, Math.PI * 0.42),
  mouthWideSmileCap: new SphereGeometry(0.012, 8, 8),
  mouthPuckerOuter: new TorusGeometry(0.052, 0.017, 10, 20),
  mouthPuckerInner: new SphereGeometry(0.044, 12, 10),

  // Hair geometries
  hairCapDome: new SphereGeometry(
    0.82 + 0.055,
    30,
    20,
    0,
    Math.PI * 2,
    0,
    Math.PI * 0.52
  ),
  hairSpikeCone: new ConeGeometry(1, 1.35, 12),
  hairClipCapsule: new CapsuleGeometry(0.036, 0.13, 6, 8),
  hairTwintailScrunchie: new TorusGeometry(0.14, 0.06, 8, 14),
  hairPonytailScrunchie: new TorusGeometry(0.18, 0.068, 8, 16),
  hairLocStrand: new CapsuleGeometry(0.078, 0.34, 8, 12),
  hairLocTip: new SphereGeometry(0.082, 10, 8),

  // TeacherCharacter geometries
  teacherHead: new SphereGeometry(0.72, 32, 28),
  teacherHairDome: new SphereGeometry(
    0.72 + 0.052,
    30,
    20,
    0,
    Math.PI * 2,
    0,
    Math.PI * 0.56
  ),
  teacherBunScrunchie: new TorusGeometry(0.25, 0.068, 10, 20),
  teacherBunWisp1: new ConeGeometry(0.068, 0.26, 8),
  teacherBunWisp2: new ConeGeometry(0.062, 0.24, 8),
  teacherBunWisp3: new ConeGeometry(0.06, 0.25, 8),
  teacherHairClip: new BoxGeometry(0.16, 0.032, 0.025),
  teacherLoaferBit: new BoxGeometry(0.12, 0.02, 0.03),
  teacherAnkle: new CylinderGeometry(0.096, 0.09, 0.24, 12),
  teacherLegUnit: new CylinderGeometry(0.185, 0.118, 1, 16),
  teacherTrouserCuff: new TorusGeometry(0.116, 0.024, 8, 16),
  teacherBelt: new TorusGeometry(0.355, 0.036, 8, 22),
  teacherBuckle: new BoxGeometry(0.115, 0.088, 0.035),
  teacherBlouse: new CapsuleGeometry(0.355, 0.62, 12, 20),
  teacherNecklaceChain: new TorusGeometry(0.175, 0.011, 6, 18, Math.PI),
  teacherPendantAndStud: new SphereGeometry(0.032, 8, 8),
  teacherBlazerBack: new CapsuleGeometry(0.37, 0.68, 12, 20),
  teacherBlazerPanel: new CapsuleGeometry(0.92, 0.52, 8, 14),
  teacherBlazerLapel: new BoxGeometry(0.128, 0.36, 0.036),
  teacherBlazerButton: new CylinderGeometry(0.032, 0.032, 0.022, 10),
  teacherBlazerCollar: new TorusGeometry(0.215, 0.038, 8, 18, Math.PI * 1.08),
  teacherHand: new SphereGeometry(0.155, 16, 14),
  teacherNeck: new CylinderGeometry(0.145, 0.16, 0.34, 14),
} as const;
