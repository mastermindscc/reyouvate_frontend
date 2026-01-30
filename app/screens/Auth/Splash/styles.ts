import {scaleSize, SPACING} from '@theme';
import {Dimensions, StyleSheet} from 'react-native';

const {height, width} = Dimensions.get('screen');
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageStyle: {
    width: '100%',
    height: '100%',
    // width: width,
    // height: height,
    resizeMode: 'cover',
  },
  authConatiner: {
    position: 'absolute',
    alignSelf: 'center',
    width: '90%',
    gap: SPACING.m,
  },
  logoContainer: {
    position: 'absolute',
    alignSelf: 'center',
    top: '10%',
  },
  logoImageStyle: {
    width: scaleSize(250),
    height: scaleSize(250),
    resizeMode: 'contain',
    aspectRatio: 1,
  },
});

export default styles;
