/**
 * The design system's fonts for expo-font (both SIL OFL 1.1, licenses in assets/fonts):
 *   import { fonts } from '@bilursag/solidui-native/fonts';
 *   const [loaded] = useFonts(fonts);
 * - Open Runde → text (font-rounded-* classes)
 * - Montserrat → large titles (font-heading-* classes)
 * The names match tokens.font.native.
 */
declare const require: (id: string) => number;

export const fonts = {
  'OpenRunde-Regular': require('../assets/fonts/OpenRunde-Regular.otf'),
  'OpenRunde-Medium': require('../assets/fonts/OpenRunde-Medium.otf'),
  'OpenRunde-Semibold': require('../assets/fonts/OpenRunde-Semibold.otf'),
  'OpenRunde-Bold': require('../assets/fonts/OpenRunde-Bold.otf'),
  'Montserrat-SemiBold': require('../assets/fonts/Montserrat-SemiBold.ttf'),
  'Montserrat-Bold': require('../assets/fonts/Montserrat-Bold.ttf'),
  'Montserrat-ExtraBold': require('../assets/fonts/Montserrat-ExtraBold.ttf'),
};
