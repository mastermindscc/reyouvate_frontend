// Navigation/BottomTabNavigator.tsx
import React, {useEffect} from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {Platform, TouchableOpacity} from 'react-native';
import {RouteNames, useText} from '@utils';
import {
  ICON_AGENTS_ACTIVE,
  ICON_AGENTS_INACTIVE,
  ICON_CHAT_ACTIVE,
  ICON_CHAT_INACTIVE,
  ICON_PROFILE_ACTIVE,
  ICON_PROFILE_INACTIVE,
  ICON_RESOURCES_ACTIVE,
  ICON_RESOURCES_INACTIVE,
} from '@assets/icons';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {COLORS, FONT_FAMILY, FONT_VARIENTS, scaleSize} from '@theme';
import ChatTabStack from './ChatTabStack';
import {ProfileView} from '@screens';
import {useGetLanguagesQuery, useGetProfileQuery} from '@redux/auth-api-slice';
import AgentStack from './AgentStack';
import ResourcesStack from './ResourcesStack';
import {addEventListener} from '@react-native-community/netinfo';
import {useDispatch} from 'react-redux';
import {setCurrentLanguage, setIsInternetConnected} from '@redux/app-slice';

const Tab = createBottomTabNavigator();

const BottomTabBar = () => {
  const {bottom} = useSafeAreaInsets();
  const {data, refetch, error} = useGetProfileQuery(null);

  const {TEXT} = useText();

  const {refetch: langRefetch, data: lD} = useGetLanguagesQuery(null);
  const dispatch = useDispatch();
  console.log('profile ', data, error);

  // useEffect(() => {
  //   if (data && 'data' in data) {
  //     if (data?.data?.language) {
  //       dispatch(setCurrentLanguage(data?.data?.language));
  //     }
  //   }
  // }, [data]);
  useEffect(() => {
    const unsubscribe = addEventListener(state => {
      if (state?.isConnected) {
        refetch();
        langRefetch();
        dispatch(setIsInternetConnected(state?.isConnected));
      }
    });
    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: COLORS.SECONDARY_COLOR,
        tabBarButton: props => (
          //@ts-ignore
          <TouchableOpacity {...props} activeOpacity={1} />
        ),
        tabBarInactiveTintColor: '#E85796',
        tabBarStyle: {
          backgroundColor: COLORS.TABS_BG,
          height: scaleSize(70) + bottom,
          // paddingBottom: bottom,
          paddingTop: scaleSize(8),
          // marginBottom: bottom || undefined,
          alignItems: 'center',
          justifyContent: 'center',
          borderTopLeftRadius: scaleSize(30),
          borderTopRightRadius: scaleSize(30),
          borderWidth: 0,
          overflow: 'hidden',
          //   paddingBottom: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarLabelStyle: {
          fontSize: FONT_VARIENTS.p,
          // includeFontPadding: false,
          fontFamily: FONT_FAMILY.Medium,
        },

        tabBarIcon: ({focused, color, size}) => {
          let ICON = ICON_CHAT_ACTIVE;

          switch (route.name) {
            case TEXT.CHAT:
              ICON = focused ? ICON_CHAT_ACTIVE : ICON_CHAT_INACTIVE;
              break;
            case TEXT.AGENTS:
              ICON = focused ? ICON_AGENTS_ACTIVE : ICON_AGENTS_INACTIVE;
              break;
            case TEXT.RESOURCES:
              ICON = focused ? ICON_RESOURCES_ACTIVE : ICON_RESOURCES_INACTIVE;
              break;
            case TEXT.PROFILE:
              ICON = focused ? ICON_PROFILE_ACTIVE : ICON_PROFILE_INACTIVE;
              break;
            default:
              ICON = ICON_CHAT_ACTIVE;
          }

          return <ICON />;
        },
      })}>
      <Tab.Screen name={TEXT.CHAT} component={ChatTabStack} />
      <Tab.Screen name={TEXT.AGENTS} component={AgentStack} />
      <Tab.Screen name={TEXT.RESOURCES} component={ResourcesStack} />
      <Tab.Screen name={TEXT.PROFILE} component={ProfileView} />
    </Tab.Navigator>
  );
};

export default BottomTabBar;
