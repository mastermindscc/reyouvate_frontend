import {View, TouchableOpacity, Pressable, StyleSheet} from 'react-native';
import React, {FC, memo, useMemo, useState} from 'react';
import styles from './styles';
import {
  ICON_BACK,
  ICON_DELETE,
  ICON_EDIT_CHAT,
  ICON_GLOBE,
  ICON_INFO,
  ICON_PLUS,
  ICON_SAVE,
  ICON_UPLOAD,
} from '@assets/icons';
import {goBack, navigate} from '@navigation-utils';
import {AppContextMenu, AppLabel} from '@global-components';
import {ChatHeaderProps} from './types';
import {useText} from '@localization';
import {RouteNames} from '@utils';
import {screenWidth, SPACING} from '@theme';

const ChatHeader: FC<ChatHeaderProps> = ({
  title,
  isLeftIcon = true,
  isRightIcon = true,
  customLeftIcon,
  customRightIcon,
  onLeftIconClick,
  onRightIconClick,
  onDeletePress,
  onEditChatPress,
  onExportPress,
  onSavePress,
  isDisabled = false,
  customStyle,
  onlayout,
}) => {
  const [isMenuVisible, setIsMenuVisible] = useState<boolean>(false);
  const {TEXT} = useText();
  const contextMenuData = useMemo(
    () => [
      {
        label: TEXT.EXPORT_AS_PDF,
        icon: <ICON_UPLOAD />,
        onPress: onExportPress,
      },
      {
        label: TEXT.EDIT_CHAT_NAME,
        icon: <ICON_EDIT_CHAT />,
        onPress: onEditChatPress,
      },
      {
        label: TEXT.SAVE,
        icon: <ICON_SAVE />,
        onPress: onSavePress,
      },
      {
        label: TEXT.DELETE,
        icon: <ICON_DELETE />,
        onPress: onDeletePress,
      },
    ],
    [onExportPress, onEditChatPress, onSavePress, onDeletePress],
  );
  const [leftIconWidth, setLeftIconWidth] = useState<number>(0);
  const [rightIconWidth, setRightIconWidth] = useState<number>(0);
  const MAX_TITLE_WIDTH =
    screenWidth -
    (leftIconWidth + rightIconWidth) -
    leftIconWidth -
    rightIconWidth;
  return (
    <>
      <View
        style={[styles.container, customStyle]}
        onLayout={event => onlayout(event?.nativeEvent?.layout?.height || 0)}>
        {isLeftIcon ? (
          <TouchableOpacity
            onLayout={e => setLeftIconWidth(e?.nativeEvent?.layout?.width || 0)}
            hitSlop={20}
            onPress={() => (onLeftIconClick ? onLeftIconClick() : goBack())}
            style={styles.leftIcon}>
            {customLeftIcon ? customLeftIcon : <ICON_BACK />}
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onLayout={e => setLeftIconWidth(e?.nativeEvent?.layout?.width)}
            hitSlop={20}
            onPress={() => navigate(RouteNames.APP_INFO)}
            style={[styles.leftIcon]}>
            {customLeftIcon ? customLeftIcon : <ICON_INFO />}
          </TouchableOpacity>
        )}
        <AppLabel
          text={title || 'Header'}
          textStyle={{
            ...styles.titleStyle,
            marginHorizontal: leftIconWidth + rightIconWidth,
            maxWidth: '70%',
          }}
          numberOfLines={1}
        />
        {isRightIcon && (
          // <TouchableOpacity onPress={onRightIconClick} style={styles.rightIcon}>
          //   {customRightIcon ? customRightIcon : <ICON_GLOBE />}
          // </TouchableOpacity>

          <View
            style={[styles.row, styles.rightIcon]}
            onLayout={e => setRightIconWidth(e?.nativeEvent?.layout?.width)}>
            {/* <TouchableOpacity
              onPress={() => navigate(RouteNames.LANGUAGE_STACK)}>
              <ICON_GLOBE />
            </TouchableOpacity> */}

            <TouchableOpacity
              disabled={isDisabled}
              onPress={() => setIsMenuVisible(prev => !prev)}
              style={{alignSelf: 'flex-end', opacity: isDisabled ? 0.3 : 1}}>
              <ICON_PLUS />
            </TouchableOpacity>
            {isMenuVisible && (
              <AppContextMenu
                position="bottom"
                menuData={contextMenuData}
                // customStyle={styles.contextMenuStyle}
                onClose={() => setIsMenuVisible(false)}
              />
            )}
          </View>
        )}
      </View>
      {isMenuVisible && (
        <Pressable
          style={[StyleSheet.absoluteFill, {zIndex: 1}]}
          onPress={() => setIsMenuVisible(false)}
        />
      )}
    </>
  );
};

export default memo(ChatHeader);

//  <View style={[styles.row]}>
//         <TouchableOpacity>
//           <ICON_GLOBE />
//         </TouchableOpacity>

//         <TouchableOpacity style={{alignSelf: 'flex-end'}}>
//           <ICON_PLUS />
//         </TouchableOpacity>
//       </View>
