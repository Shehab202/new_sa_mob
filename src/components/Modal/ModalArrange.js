/* eslint-disable react-native/no-inline-styles */
import React, { useState, useEffect } from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import { View, Text, Button, Icon } from '../../ui';
import RadioButton from '../RadioButton';
import colors from '../../ui/defaults/colors';
import { useSelector } from 'react-redux';
import { Platform } from 'react-native';

export const FilterRow = props => {
  const [checked, setChecked] = useState(props.checked);
  const { status, item, onCheck } = props;

  useEffect(() => {
    setChecked(status);
  }, [status]);

  return (
    <View stretch style={{ alignItems: 'center' }} row mh={4}>
      <RadioButton
        onPress={val => {
          onCheck(checked);
        }}
        status={checked}
        value={checked}
        square
        color={checked ? 'primary' : 'secondaryText'}
      />
      <Text size={7} bold color={checked ? 'primaryText' : 'secondaryText'}>
        {item.name}
      </Text>
      {item.id === 3 &&
        <Text mh={3} color={colors.white} borderRadius={5}
          bold ph={1} size={5} backgroundColor={'thirdly'}>NEW</Text>
      }
    </View>
  );
};

export default function ModalArrange(props) {
  const [checkedId, setCheckedId] = useState();
  const rtl = useSelector(state => state.lang.rtl);
  return (
    <Modal
      isVisible={props.visible}
      transparent
      onRequestClose={() => {
        props.changeState(false);
      }}
      useNativeDriver
      onBackdropPress={() => props.changeState(false)}
      onBackButtonPress={() => props.changeState(false)}
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 0,
      }}>
      <View
        stretch
        style={{ alignSelf: 'center' }}
        center
        width={85}
        backgroundColor="white"
        touchableOpacity
        disabled
        onPress={() => { }}>
        <View stretch center>
          <Text bold size={7} mt={3} mb={5} color="primaryText">
            {props.title}
          </Text>
        </View>
        <Icon
          type={'MaterialCommunityIcons'}
          name={'close-thick'}
          size={6.5}
          circleRadius={6}
          color="secondaryText"
          pt={Platform.OS === 'ios' ? 3 : undefined}
          backgroundColor="rgba(114,124,142,0.2)"
          m={4}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
          }}
          onPress={() => {
            this.props.changeState(false);
          }}
        />

        {props.filterObjects.map(item => {
          return (
            <FilterRow
              item={item}
              onCheck={flag => {
                if (flag) {
                  setCheckedId('');
                } else {
                  setCheckedId(item.id);
                }
              }}
              status={checkedId === item.id}
            />
          );
        })}
        <Button
          stretch
          mh={5}
          mv={6}
          backgroundColor={'primary'}
          title={I18n.t('search')}
          color={'white'}
          touchableOpacity
          elevation={4}
          onPress={() => {
            props.onDone(checkedId);
          }}
        />
      </View>
    </Modal>
  );
}
