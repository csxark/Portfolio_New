'use client';

import { useEffect } from 'react';
import { ShaderGradientCanvas, ShaderGradient } from '@shadergradient/react';

export type ShaderPalette = {
  color1: string;
  color2: string;
  color3: string;
  brightness: number;
  reflection: number;
  uStrength: number;
  uDensity: number;
  lightType: '3d' | 'env';
  grain: 'on' | 'off';
};

/** Dark mode: orange, deep blue, and light gray from the site palette. */
export const DARK_PALETTE: ShaderPalette = {
  color1: '#FE7F2D',
  color2: '#233D4D',
  color3: '#000000',
  brightness: 0.6,
  reflection: 0.3,
  uStrength: 0.3,
  uDensity: 0.85,
  lightType: 'env',
  grain: 'on',
};

/** Light mode: runs the exact dark-mode shader with complementary colors so CSS invert(1) yields pure #FFFFFF + grainy #00D5FF cyan. */
export const LIGHT_PALETTE: ShaderPalette = {
  color1: '#FF2A00',
  color2: '#3B1C08',
  color3: '#000000',
  brightness: 0.6,
  reflection: 0.3,
  uStrength: 0.3,
  uDensity: 0.85,
  lightType: 'env',
  grain: 'on',
};

type Props = {
  pixelDensity: number;
  animate: boolean;
  speed: number;
  palette: ShaderPalette;
};

/**
 * Geometry/camera/rotation preserved; palette + strength/density/brightness/reflection/grain theme-driven.
 */
export default function ShaderLayer({ pixelDensity, animate, speed, palette }: Props) {
  useEffect(() => {
    return () => {
      // ShaderGradientCanvas manages its renderer; this effect ensures React cleanup boundaries are explicit.
    };
  }, []);

  return (
    <ShaderGradientCanvas
      style={{ width: '100%', height: '100%' }}
      lazyLoad={undefined}
      fov={undefined}
      pixelDensity={pixelDensity}
      pointerEvents="none"
      powerPreference="low-power"
    >
      <ShaderGradient
        animate={animate ? 'on' : 'off'}
        type="sphere"
        wireframe={false}
        shader="defaults"
        uTime={0}
        uSpeed={speed}
        uStrength={palette.uStrength}
        uDensity={palette.uDensity}
        uFrequency={5.5}
        uAmplitude={3.2}
        positionX={-0.1}
        positionY={0}
        positionZ={0}
        rotationX={0}
        rotationY={130}
        rotationZ={70}
        color1={palette.color1}
        color2={palette.color2}
        color3={palette.color3}
        reflection={palette.reflection}
        cAzimuthAngle={270}
        cPolarAngle={180}
        cDistance={0.5}
        cameraZoom={15.1}
        lightType={palette.lightType}
        brightness={palette.brightness}
        envPreset="city"
        grain={palette.grain}
        toggleAxis={false}
        zoomOut={false}
        hoverState=""
        enableTransition={false}
      />
    </ShaderGradientCanvas>
  );
}
