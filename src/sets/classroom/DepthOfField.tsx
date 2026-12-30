import React, { useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

export interface DepthOfFieldProps {
  /** World distance from camera that stays in crisp focus (default: 4.8) */
  focus?: number;
  /** Depth-of-field blur falloff strength (default: 0.0024) */
  aperture?: number;
  /** Maximum bokeh blur radius in UV units (default: 0.009) */
  maxblur?: number;
  /** Toggle postprocessing pass on/off (default: true) */
  enabled?: boolean;
}

/**
 * Deterministic Three.js BokehPass depth-of-field postprocessing effect
 * compatible with Three.js 0.188 and Remotion frame-by-frame rendering.
 */
export const DepthOfField: React.FC<DepthOfFieldProps> = ({
  focus = 4.8,
  aperture = 0.0024,
  maxblur = 0.009,
  enabled = true,
}) => {
  const { gl, scene, camera, size } = useThree();

  const { composer, bokehPass } = useMemo(() => {
    const effectComposer = new EffectComposer(gl);
    effectComposer.addPass(new RenderPass(scene, camera));
    const bokeh = new BokehPass(scene, camera, {
      focus,
      aperture,
      maxblur,
    });
    effectComposer.addPass(bokeh);
    effectComposer.addPass(new OutputPass());
    return { composer: effectComposer, bokehPass: bokeh };
    // Recreate composer only if core WebGL/scene/camera instances change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl, scene, camera]);

  useEffect(() => {
    composer.setPixelRatio(gl.getPixelRatio());
    composer.setSize(size.width, size.height);
    const uniforms = bokehPass.materialBokeh.uniforms;
    if (uniforms.aspect) {
      uniforms.aspect.value = size.width / Math.max(1, size.height);
    }
  }, [composer, bokehPass, gl, size.width, size.height]);

  useEffect(() => {
    const uniforms = bokehPass.materialBokeh.uniforms;
    if (uniforms.focus) uniforms.focus.value = focus;
    if (uniforms.aperture) uniforms.aperture.value = aperture;
    if (uniforms.maxblur) uniforms.maxblur.value = maxblur;
  }, [bokehPass, focus, aperture, maxblur]);

  useEffect(() => {
    return () => {
      composer.dispose();
    };
  }, [composer]);

  useFrame(() => {
    if (enabled) {
      composer.render();
    } else {
      gl.render(scene, camera);
    }
  }, 1);

  return null;
};
