import { Config } from '@remotion/cli/config';

// Recommended for Three.js / WebGL rendering in headless Chromium
Config.setVideoImageFormat('jpeg');
Config.setOverwriteOutput(true);
Config.setChromiumOpenGlRenderer('angle');
