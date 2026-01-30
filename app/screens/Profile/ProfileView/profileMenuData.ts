import {
  ICON_CHATS,
  ICON_INFO_MENU,
  ICON_LANGUAGE,
  ICON_LOCK,
  ICON_MEMBERSHIP,
} from '@assets/icons';
import {TEXT} from '@constants';
import {navigate} from '@navigation-utils';
import {RouteNames, translate, useText} from '@utils';

const useProfileMenuData = () => {
  const {TEXT} = useText();
  const profileMenu = [
    {
      title: TEXT.CHANGE_PASSWORD,
      icon: ICON_LOCK,
      onPress: () => navigate(RouteNames.CHANGE_PASSWORD),
    },
    // {
    //   title: TEXT.LANGUAGE,
    //   icon: ICON_LANGUAGE,
    //   onPress: () => navigate(RouteNames.LANGUAGE),
    // },
    {
      title: TEXT.MEMBERSHIP_STATUS,
      icon: ICON_MEMBERSHIP,
      onPress: () => navigate(RouteNames.MEMBERSHIP),
    },
    {
      title: TEXT.SAVED_CHATS,
      icon: ICON_CHATS,
      onPress: () => navigate(RouteNames.SAVED_CHATS),
    },
    {
      title: TEXT.INFORMATION,
      icon: ICON_INFO_MENU,
      onPress: () => navigate(RouteNames.INFORMATION),
    },
  ];

  return {
    profileMenu,
  };
};
export default useProfileMenuData;
