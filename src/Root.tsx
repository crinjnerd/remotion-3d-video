import { Composition } from 'remotion';
import {
  VIDEO_DURATION_IN_FRAMES,
  VIDEO_FPS,
  VIDEO_HEIGHT,
  VIDEO_WIDTH,
} from './constants';
import {
  AllergyPreviewScene,
  BurgerRestaurantExteriorScene,
  BurgerRestaurantScene,
  ClassroomAllergyScene,
  GrandmaPreviewScene,
  HairLineupScene,
  HouseExteriorPreviewScene,
  HouseTourScene,
  IntroScene,
  JointPreviewScene,
  LivingRoomPetsScene,
  SupermarketExteriorScene,
  SupermarketMunchiesScene,
  SupermarketScene,
  TeacherPreviewScene,
  VapePreviewScene,
  VehiclesPreviewScene,
  WeirdAlPreviewScene,
} from './scenes';
import { CLASSROOM_ALLERGY_TIMINGS } from './scenes/classroomAllergyVoiceover';
import { SUPERMARKET_TIMINGS } from './scenes/supermarketMunchiesVoiceover';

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
        id="ClassroomAllergy"
        component={ClassroomAllergyScene}
        durationInFrames={CLASSROOM_ALLERGY_TIMINGS.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="SupermarketMunchies"
        component={SupermarketMunchiesScene}
        durationInFrames={SUPERMARKET_TIMINGS.totalFrames}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="WeirdAlPreview"
        component={WeirdAlPreviewScene}
        durationInFrames={360}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          showAccordion: true,
          showMustache: false,
          showGlasses: false,
          shirtBaseColor: '#0d7377',
        }}
      />
      <Composition
        id="JointPreview"
        component={JointPreviewScene}
        durationInFrames={360}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          isLit: true,
          burnProgress: 0,
          showTipLabel: true,
        }}
      />
      <Composition
        id="VapePreview"
        component={VapePreviewScene}
        durationInFrames={360}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          batteryPercent: 86,
          bodyColor: '#2c3647',
          accentColor: '#38bdf8',
        }}
      />
      <Composition
        id="SupermarketExterior"
        component={SupermarketExteriorScene}
        durationInFrames={360}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="Supermarket"
        component={SupermarketScene}
        durationInFrames={720}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="BurgerRestaurantExterior"
        component={BurgerRestaurantExteriorScene}
        durationInFrames={360}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
      <Composition
        id="BurgerRestaurant"
        component={BurgerRestaurantScene}
        durationInFrames={900}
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
