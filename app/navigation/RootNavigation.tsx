import React, {useState} from 'react';
import {NavigationContainer} from '@react-navigation/native';

import DashboardStack from './stacks/DashboardStack';
import {navigationRef} from './utils/NavigationUtils';
import {getPrefsValue, RouteNames} from '@utils';
// import {STORAGE, TOAST_CONFIG} from '@constants';
import {View} from 'react-native';
import Toast from 'react-native-toast-message';
import AuthStack from './stacks/AuthStack';
import {STORAGE, TOAST_CONFIG} from '@constants';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {useAppSelector} from '../redux/reduxHook';

const RootNavigation = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const isLogin = useAppSelector(state => state.app.isLogin);

  const isOnBoarding = getPrefsValue(STORAGE.ISONBOARDING) === 'true';
  const Stack = createNativeStackNavigator();

  return (
    <NavigationContainer ref={navigationRef}>
      {!isLogin ? <AuthStack /> : <DashboardStack />}
      <Toast config={TOAST_CONFIG} />
    </NavigationContainer>
  );
};

export default RootNavigation;
