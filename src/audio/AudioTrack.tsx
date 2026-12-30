import React from 'react';
import { Audio, staticFile } from 'remotion';

export interface AudioTrackProps {
  /** Filename located under public/audio/, e.g. "theme.mp3" */
  fileName?: string;
  volume?: number;
  startFrom?: number;
}

/**
 * Reusable audio wrapper that loads local tracks from public/audio/.
 * Renders nothing when no fileName is provided.
 */
export const AudioTrack: React.FC<AudioTrackProps> = ({
  fileName,
  volume = 1,
  startFrom = 0,
}) => {
  if (!fileName) {
    return null;
  }

  return (
    <Audio
      src={staticFile(`audio/${fileName}`)}
      volume={volume}
      startFrom={startFrom}
    />
  );
};
