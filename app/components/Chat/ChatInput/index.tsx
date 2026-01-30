import {View, TextInput, TouchableOpacity} from 'react-native';
import React, {useMemo, useState} from 'react';
import {COLORS, FONT_FAMILY, scaleSize, SPACING} from '@theme';
import {ICON_INPUT_RADIUS, ICON_SEND} from '@assets/icons';
import {AppImage} from '@global-components';
import {useAppSelector} from '@redux/reduxHook';
import Animated from 'react-native-reanimated';
import {useText} from '@localization';

const ChatInput = ({
  onPress,
  isDisabled = false,
}: {
  onPress: (text: string) => void;
  isDisabled: boolean;
}) => {
  const {TEXT} = useText();
  const Profile = useAppSelector(state => state.app?.userInfo);
  const [text, setText] = useState<string>('');

  const isSendDisabled = useMemo(() => {
    const trimmed = text.trim();
    return isDisabled || trimmed.length === 0;
  }, [text, isDisabled]);

  return (
    <View
      style={{
        marginVertical: scaleSize(12),
        flexDirection: 'row',
        gap: SPACING.custom(12),
        // alignItems: 'center',
      }}>
      <AppImage
        imageContainerStyle={{
          height: scaleSize(52),
          aspectRatio: 1,
          borderRadius: scaleSize(52) / 2,
        }}
        uri={Profile?.image}
      />
      <Animated.View
        style={{
          borderRadius: SPACING.custom(12),
          backgroundColor: COLORS.TABS_BG,
          paddingVertical: SPACING.xs,
          paddingHorizontal: SPACING.m,
          flexDirection: 'row',
          //   alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: scaleSize(52),
          flexGrow: 1,
          flexShrink: 1,
        }}>
        <View style={{position: 'absolute', left: -6, bottom: 0}}>
          <ICON_INPUT_RADIUS />
        </View>
        <TextInput
          placeholder={TEXT.ASK_A_QUESTION}
          placeholderTextColor={COLORS.BODY_TEXT_COLOR}
          multiline={true}
          numberOfLines={3}
          value={text}
          onChangeText={setText}
          style={{
            fontSize: 16,
            fontFamily: FONT_FAMILY.Regular,
            flexGrow: 1,
            flexShrink: 1,
          }}
        />
        <TouchableOpacity
          disabled={isSendDisabled}
          onPress={() => {
            onPress(text);
            setText('');
          }}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#FDFCFA',
            height: scaleSize(36),
            width: scaleSize(36),
            borderRadius: scaleSize(36),
            // aspectRatio: 1,
            opacity: isSendDisabled ? 0.4 : 1,
          }}>
          <View style={{paddingTop: scaleSize(3)}}>
            <ICON_SEND />
          </View>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default ChatInput;
