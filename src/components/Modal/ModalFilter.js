/* eslint-disable react-native/no-inline-styles */
import React, { useState, useEffect } from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import { View, Text, Button, Icon, List, responsiveHeight, ScrollView } from '../../ui';
import RadioButton from '../RadioButton';
import { API_ENDPOINT } from '../../configs';
import colors from '../../ui/defaults/colors';
import { FlatList, Platform } from 'react-native';
import { useSelector } from 'react-redux';
import ColorRow from './ColorRow';
import { View as RNView, TouchableOpacity } from 'react-native';

export const FilterRow = props => {
  const [checked, setChecked] = useState(props.checked);
  const { status, item, onCheck, color } = props;

  useEffect(() => {
    setChecked(status);
  }, [status]);

  return (
    <View
      row
      m={4}
      touchableOpacity
      onPress={val => {
        onCheck(checked);
      }}>
      {!color && <RadioButton
        onPress={val => {
          onCheck(checked);
        }}
        status={checked}
        value={checked}
        square
        color={checked ? colors.primary : 'gray'}
      />
      }
      {color ?
        <View stretch circleRadius={12} touchableOpacity
          onPress={val => {
            onCheck(checked);
          }}
          center bw={checked ? 4 : 0}
          bc={'#' + item.value}>
          <View circleRadius={8} backgroundColor={'#' + item.value}
          />
        </View>
        :
        <Text size={8} color={checked ? colors.primary : 'gray'} bold>
          {item.name}
        </Text>
      }
    </View>
  );
};

export default function ModalFilter(props) {
  const rtl = useSelector(state => state.lang.rtl)
  const [checkedId, setCheckedId] = useState([]);
  const [sizeIds, setSizeIds] = useState([]);
  const [colorIds, setColorIds] = useState([]);
  const [fromPrice, setFromPrice] = useState('');
  const [toPrice, setToPrice] = useState('');

  const [openBrand, setOpenBrand] = useState(false);
  const [openSize, setOpenSize] = useState(false);
  const [openColor, setOpenColor] = useState(true);
  const [openPrice, setOpenPrice] = useState(true);
  const [selectedColor, setSelectedColor] = useState();
  const [multiSliderValue, setMultiSliderValue] = React.useState([50, 300]);
  const multiSliderValuesChange = values => {
    setFromPrice(values[0]);
    setToPrice(values[1])
    setMultiSliderValue(values)
  };
  const [colorData, setColorData] = useState();
  const [scrollOffset, setScrollOffset] = useState(null);
  console.log("---------------------------------- +++++++++++++++++++++++++++++++++ ", props.hasSizes, props.categoryId)

  return (
    <Modal
      isVisible={props.visible}
      transparent
      // propagateSwipe={true}
      // swipeDirection={'up','down'}
      onRequestClose={() => {
        props.changeState(false);
      }}
      useNativeDriver
      onBackdropPress={() => props.changeState(false)}
      onBackButtonPress={() => props.changeState(false)}
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        margin: 0,
      }}>
      <View
        stretch
        // style={{alignSelf: 'center'}}
        flex marginTop={responsiveHeight(5)}
        backgroundColor="white"
        touchableOpacity
        disabled
        onPress={() => { }}>
        <View stretch center>
          <Text bold size={9} mv={3} color="secondary">
            {props.title}
          </Text>
        </View>
        <Icon
          type={'AntDesign'}
          name={'close'}
          pt={Platform.OS === 'ios' ? 3 : undefined}
          size={7}
          circleRadius={8}
          backgroundColor="#DCDCDC"
          m={7}
          style={{
            position: 'absolute',
            top: 0,
            left: rtl ? 0 : undefined,
            right: rtl ? undefined : 0,
          }}
          onPress={() => {
            props.changeState(false);
          }}
        />
        <ScrollView flex stretch keyboardShouldPersistTaps='always'>
          <View stretch backgroundColor={colors.bg} m={5} ph={5}>
            <View stretch row spaceBetween mv={3} >
              <Text >{I18n.t('brand')}</Text>
              <Icon
                type={'MaterialIcons'}
                name={openBrand ? 'keyboard-arrow-up' : "keyboard-arrow-down"}
                size={12}
                onPress={() => {
                  setOpenBrand(!openBrand)
                }}
              />
            </View>
            {openBrand &&
              // <View onStartShouldSetResponder={() => true} flexGrow={1}
              // // style={{ flex: 1, flexGrow: 1, backgroundColor: 'red' }} flex={1} stretch backgroundColor='red'
              // >
              <List
                flatList
                height={20}
                rowRenderer={(item, index) => (
                  <FilterRow
                    item={item}
                    index={index}
                    onCheck={flag => {
                      if (flag) {
                        let ind = checkedId.indexOf(item.id);
                        let arr = checkedId.slice();
                        arr.splice(ind, 1);
                        setCheckedId(arr);
                      } else {
                        let arr = checkedId.slice();
                        arr.push(item.id);
                        setCheckedId(arr);
                      }
                    }}
                    status={checkedId.indexOf(item.id) !== -1}
                  />
                )}
                noLottie
                apiRequest={{
                  url: `${API_ENDPOINT}/trade-mark`,
                  params: {
                    category: props.categoryId,
                  },
                  responseResolver: response => {
                    return {
                      data: response.data.data,
                      pageCount: response.data.pageCount,
                    };
                  },
                  onError: error => {
                    I18n.t('ui-error-happened');
                  },
                }}
              />
              // </View>
            }
          </View>

          {props.hasSizes ?
            <View stretch backgroundColor={colors.bg} m={5} ph={5}>
              <View stretch row spaceBetween mv={3} >
                <Text >{I18n.t('size')}</Text>
                <Icon
                  type={'MaterialIcons'}
                  name={openSize ? 'keyboard-arrow-up' : "keyboard-arrow-down"}
                  size={12}
                  onPress={() => {
                    setOpenSize(!openSize)
                  }}
                />
              </View>
              {openSize &&
                <List
                  flatList
                  height={20}
                  rowRenderer={(item, index) => (
                    <FilterRow
                      item={item}
                      index={index}
                      onCheck={flag => {
                        if (flag) {
                          let ind = sizeIds.indexOf(item.id);
                          let arr = sizeIds.slice();
                          arr.splice(ind, 1);
                          setSizeIds(arr);
                        } else {
                          let arr = sizeIds.slice();
                          arr.push(item.id);
                          setSizeIds(arr);
                        }
                      }}
                      status={sizeIds.indexOf(item.id) !== -1}
                    />
                  )}
                  noLottie
                  apiRequest={{
                    url: `${API_ENDPOINT}/size`,
                    params: {
                      category: props.categoryId,
                    },
                    responseResolver: response => {
                      return {
                        data: response.data.data,
                        pageCount: response.data.pageCount,
                      };
                    },
                    onError: error => {
                      I18n.t('ui-error-happened');
                    },
                  }}
                />
              }
            </View>
            : null}
          <View stretch backgroundColor={colors.bg} m={5} ph={5}>
            <View stretch row spaceBetween mv={3} >
              <Text >{I18n.t('color')}</Text>
              <Icon
                type={'MaterialIcons'}
                name={openColor ? 'keyboard-arrow-up' : "keyboard-arrow-down"}
                size={12}
                onPress={() => {
                  setOpenColor(!openColor)
                }}
              />
            </View>
            {openColor &&
              // <FlatList
              //   backgroundColor="transparent"
              //   horizontal
              //   inverted
              //   keyExtractor={item => item.color}
              //   // getItemLayout={(data, index) => (
              //   //   { length: responsiveWidth(20), offset: responsiveWidth(20) * index, index }
              //   // )}
              //   renderItem={(data, index) => <ColorRow
              //     data={data}
              //     index={index}
              //     selected={selectedColor}
              //     notInStock={false}
              //     onSeleted={(item, index) => {
              //       setSelectedColor(index)
              //       // colorRef.current.scrollToIndex({ index: index, animated: true })
              //     }}
              //   />
              //   }
              //   data={colorData}
              // // ref={colorRef}
              // />
              <List
                flatList
                height={12}
                horizontal
                rowRenderer={(item, index) => (
                  <FilterRow
                    item={item}
                    index={index}
                    color
                    onCheck={flag => {
                      if (flag) {
                        let ind = colorIds.indexOf(item.id);
                        let arr = colorIds.slice();
                        arr.splice(ind, 1);
                        setColorIds(arr);
                      } else {
                        let arr = colorIds.slice();
                        arr.push(item.id);
                        setColorIds(arr);
                      }
                    }}
                    status={colorIds.indexOf(item.id) !== -1}
                  />
                )}
                noLottie
                apiRequest={{
                  url: `${API_ENDPOINT}/color`,
                  params: {
                    category: props.categoryId,
                  },
                  responseResolver: response => {
                    return {
                      data: response.data.data,
                      pageCount: response.data.pageCount,
                    };
                  },
                  onError: error => {
                    I18n.t('ui-error-happened');
                  },
                }}
              />
            }

          </View>

          <View stretch backgroundColor={colors.bg} m={5} ph={5}>
            <View stretch row spaceBetween mv={3} >
              <Text >{I18n.t('price')}</Text>
              <Icon
                type={'MaterialIcons'}
                name={openPrice ? 'keyboard-arrow-up' : "keyboard-arrow-down"}
                size={12}
                onPress={() => {
                  setOpenPrice(!openPrice)
                }}
              />
            </View>
          </View>

          <Button
            stretch
            m={10}
            backgroundColor={'secondary'}
            title={I18n.t('apply')}
            color={'white'}
            touchableOpacity
            elevation={9}
            onPress={() => {

              props.onDone(checkedId, sizeIds, colorIds, fromPrice, toPrice);
            }}
          />
        </ScrollView>
      </View>
    </Modal>
  );
}
