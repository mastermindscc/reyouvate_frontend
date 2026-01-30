import {COLORS, scaleSize, SPACING} from '@theme';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  imageStyle: {
    alignSelf: 'center',
    maxHeight: scaleSize(120),
    aspectRatio: 1,
  },
  promptContainer: {
    backgroundColor: COLORS.OFF_WHITE,
    padding: SPACING.m,
    gap: SPACING.custom(20),
    borderRadius: SPACING.custom(12),
    borderWidth: 1,
    borderColor: COLORS.LIGHT_BORDER_COLOR,
  },
  promptTextContainer: {
    borderRadius: SPACING.custom(10),
    borderWidth: 1,
    borderColor: COLORS.LIGHT_BROWN,
    backgroundColor: COLORS.SECONDARY_COLOR,
    padding: SPACING.m,
  },
});

export default styles;
