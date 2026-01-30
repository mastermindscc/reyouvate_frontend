import {FONT_FAMILY, FONT_VARIENTS, scaleSize, SPACING} from '@theme';
import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    // justifyContent: 'space-between',
    width: '100%',
    paddingVertical: SPACING.custom(12),
  },
  leftIcon: {
    left: 0,
    position: 'absolute',
    zIndex: 1,
    paddingRight: SPACING.xxs,
  },
  rightIcon: {
    right: 0,
    position: 'absolute',
    // backgroundColor: 'red',
    paddingLeft: SPACING.xxs,
  },
  titleStyle: {
    fontSize: FONT_VARIENTS.custom(20),
    fontFamily: FONT_FAMILY.Semibold,
    textAlign: 'center',
    flex: 1,
    maxWidth: '70%',
    alignSelf: 'center',
    paddingHorizontal: SPACING.s,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: SPACING.custom(10),
  },
  // contextMenuStyle: {
  //   top: scaleSize(30),
  //   right: 0,
  //   zIndex: 2,
  // },
});

export default styles;
