import React, {FC} from 'react';
import {View, Text, Modal, ViewStyle} from 'react-native';
import styles from './styles';
import {IAppModal} from './types';

const AppModal: FC<IAppModal> = ({
  visible,
  onClose,
  animationType = 'slide',
  children,
  customStyle = {},
}) => {
  return (
    <Modal
      visible={visible}
      onRequestClose={onClose}
      transparent={true}
      animationType={animationType}>
      <View style={{...styles.container, ...customStyle}}>{children}</View>
    </Modal>
  );
};
export default AppModal;
