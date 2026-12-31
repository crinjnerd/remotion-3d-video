import React from 'react';
import { ChibiCharacter, type ChibiCharacterProps } from './ChibiCharacter';

export type GirlCharacterProps = Omit<
  ChibiCharacterProps,
  'outfit' | 'showEyelashes'
> & {
  /** Override eyelashes if desired (default: true) */
  showEyelashes?: boolean;
};

/**
 * Reusable stylized chibi girl character wearing a clean normal t-shirt
 * (no hood, no strings, no kangaroo pocket), shoulder-length hair,
 * flared eyelashes, larger circular twinkling eyes, and proper chibi legs.
 */
export const GirlCharacter: React.FC<GirlCharacterProps> = React.memo(
  ({
    hoodieColor = '#9b82f3',
    hairColor = '#6e3b2e',
    hairAccentColor = '#ffd166',
    hairStyle = 'girl-shoulder',
    eyeColor = '#3289e8',
    pantsColor = '#3d4760',
    shoeColor = '#39324a',
    showEyelashes = true,
    ...rest
  }) => {
    return (
      <ChibiCharacter
        outfit="shirt"
        hoodieColor={hoodieColor}
        hairColor={hairColor}
        hairAccentColor={hairAccentColor}
        hairStyle={hairStyle}
        eyeColor={eyeColor}
        pantsColor={pantsColor}
        shoeColor={shoeColor}
        showEyelashes={showEyelashes}
        {...rest}
      />
    );
  }
);
