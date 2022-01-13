import React, { useState, useEffect } from 'react';
import I18n from 'react-native-i18n';
import {
  View,
  Text,
  Button,
  Icon,
  List,
  responsiveHeight,
  ScrollView,
  RadioButton,
  Navigation,
  Wrapper,
} from '../../ui';
import { API_ENDPOINT } from '../../configs';
import colors from '../../ui/defaults/colors';
import { useSelector } from 'react-redux';
import Header from '../../components/Header';

export const FilterRow = (props) => {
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
      onPress={(val) => {
        onCheck(checked);
      }}>
      {!color && (
        <RadioButton
          onPress={(val) => {
            onCheck(checked);
          }}
          status={checked}
          selected={checked}
          square
          activeColor={checked ? colors.primary : 'gray'}
        />
      )}
      {color ? (
        <View
          stretch
          circleRadius={12}
          touchableOpacity
          onPress={(val) => {
            onCheck(checked);
          }}
          center
          bw={checked ? 4 : 0}
          bc={'#' + item.value}>
          <View circleRadius={8} backgroundColor={'#' + item.value} />
        </View>
      ) : (
        <Text color={checked ? colors.primary : 'gray'} bold>
          {item.name}
        </Text>
      )}
    </View>
  );
};

const Fliter = (props) => {
  console.log("---- Fliter screen +++++++++++++++++++ ", props.minPrice, props.maxPrice)

  const rtl = useSelector((state) => state.lang.rtl);
  const [checkedId, setCheckedId] = useState([]);
  const [sizeIds, setSizeIds] = useState([]);
  const [colorIds, setColorIds] = useState([]);
  const [fromPrice, setFromPrice] = useState('');
  const [toPrice, setToPrice] = useState('');

  const [openBrand, setOpenBrand] = useState(true);
  const [openSize, setOpenSize] = useState(true);
  const [openColor, setOpenColor] = useState(true);
  const [openPrice, setOpenPrice] = useState(true);
  const [selectedColor, setSelectedColor] = useState();
  const [multiSliderValue, setMultiSliderValue] = React.useState([props.minPrice, props.maxPrice]);
  const multiSliderValuesChange = (values) => {
    setFromPrice(values[0]);
    setToPrice(values[1]);
    setMultiSliderValue(values);
  };

  // useEffect(() => {
  //     BackHandler.addEventListener('hardwareBackPress1', handleBackButtonClick);
  //     return () => {
  //         BackHandler.removeEventListener('hardwareBackPress1', handleBackButtonClick);
  //     };
  // }, []);

  // const handleBackButtonClick = () => {
  //     Navigation.dismissOverlay(props.componentId)
  //     return true;
  // };

  return (
    <Wrapper>
      <View flex stretch>
        <Header
          title={props.title}
          hideBack
          showClose
          backgroundColor={colors.white}
        />

        <ScrollView flex stretch backgroundColor={colors.white}>
          <View stretch backgroundColor={colors.bg} m={2} ph={5}>
            <View
              stretch
              row
              spaceBetween
              mv={1}
              onPress={() => {
                setOpenBrand(!openBrand);
              }}>
              <Text bold>{I18n.t('brand')}</Text>
              <Icon
                type={'MaterialIcons'}
                name={openBrand ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
                size={12}
              />
            </View>
            {
              openBrand && (
                // <View onStartShouldSetResponder={() => true} flexGrow={1}
                // // style={{ flex: 1, flexGrow: 1, backgroundColor: 'red' }} flex={1} stretch backgroundColor='red'
                // >
                <List
                  flex
                  flatList
                  pb={4}
                  height={20}
                  rowRenderer={(item, index) => (
                    <FilterRow
                      item={item}
                      index={index}
                      onCheck={(flag) => {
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
                    responseResolver: (response) => {
                      // console.log(
                      //   '---------------------------------- ',
                      //   response.data.data,
                      // );
                      return {
                        data: response.data.data,
                        pageCount: response.data.pageCount,
                      };
                    },
                    onError: (error) => {
                      I18n.t('ui-error-happened');
                    },
                  }}
                />
              )
              // </View>
            }
          </View>

          {props.hasSizes ? (
            <View stretch backgroundColor={colors.bg} m={2} ph={5}>
              <View
                stretch
                row
                spaceBetween
                mv={1}
                onPress={() => {
                  setOpenSize(!openSize);
                }}>
                <Text bold>{I18n.t('size')}</Text>
                <Icon
                  type={'MaterialIcons'}
                  name={openSize ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
                  size={12}
                />
              </View>
              {openSize && (
                <List
                  flatList
                  pb={4}
                  height={20}
                  rowRenderer={(item, index) => (
                    <FilterRow
                      item={item}
                      index={index}
                      onCheck={(flag) => {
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
                    responseResolver: (response) => {
                      console.log("response.data.data ", response.data.data.length)
                      return {
                        data: response.data.data,
                        pageCount: response.data.pageCount,
                      };
                    },
                    onError: (error) => {
                      I18n.t('ui-error-happened');
                    },
                  }}
                />
              )}
            </View>
          ) : null}
          <View stretch backgroundColor={colors.bg} m={2} ph={5}>
            <View
              stretch
              row
              spaceBetween
              mv={1}
              onPress={() => {
                setOpenColor(!openColor);
              }}>
              <Text bold>{I18n.t('color')}</Text>
              <Icon
                type={'MaterialIcons'}
                name={openColor ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
                size={12}
              />
            </View>
            {openColor && (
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
                // height={8}
                // pv={5}
                horizontal
                rowRenderer={(item, index) => (
                  <FilterRow
                    item={item}
                    index={index}
                    color
                    onCheck={(flag) => {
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
                  responseResolver: (response) => {
                    console.log(
                      '........................................................',
                      response.data.data.length,
                    );
                    return {
                      data: response.data.data,
                      pageCount: response.data.pageCount,
                    };
                  },
                  onError: (error) => {
                    I18n.t('ui-error-happened');
                  },
                }}
              />
            )}
          </View>

          <View stretch backgroundColor={colors.bg} m={2} ph={5}>
            <View
              stretch
              row
              spaceBetween
              mv={1}
              onPress={() => {
                setOpenPrice(!openPrice);
              }}>
              <Text bold>{I18n.t('price')}</Text>
              <Icon
                type={'MaterialIcons'}
                name={openPrice ? 'keyboard-arrow-up' : 'keyboard-arrow-down'}
                size={12}
              />
            </View>
          </View>

          <Button
            stretch
            m={5}
            backgroundColor={'secondary'}
            title={I18n.t('apply')}
            color={'white'}
            touchableOpacity
            elevation={9}
            onPress={() => {
              props.onDone(checkedId, sizeIds, colorIds, fromPrice, toPrice);
              Navigation.pop();
            }}
          />
        </ScrollView>
      </View>
    </Wrapper>
  );
};

export default Fliter;
