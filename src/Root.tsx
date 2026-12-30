import { Composition } from 'remotion';
import {
  VIDEO_DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './constants';
import {
  AllergyPreviewScene,
  GrandmaPreviewScene,
  HairLineupScene,
  HouseExteriorPreviewScene,
  HouseTourScene,
  IntroScene,
  LivingRoomPetsScene,
  TeacherPreviewScene,
  VehiclesPreviewScene,
} from './scenes';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainVideo"
        component={IntroScene}
        durationInFrames={VIDEO_DURATION_IN_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="VehiclesPreview"
        component={VehiclesPreviewScene}
        durationInFrames={360}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="HouseExteriorPreview"
        component={HouseExteriorPreviewScene}
        durationInFrames={360}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="LivingRoomPets"
        component={LivingRoomPetsScene}
        durationInFrames={300}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="TeacherPreview"
        component={TeacherPreviewScene}
        durationInFrames={300}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="GrandmaPreview"
        component={GrandmaPreviewScene}
        durationInFrames={300}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="HouseTour"
        component={HouseTourScene}
        durationInFrames={900}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="AllergyPreview"
        component={AllergyPreviewScene}
        durationInFrames={360}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ seed: 42 }}
      />
      <Composition
        id="HairLineup"
        component={HairLineupScene}
        durationInFrames={60}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
