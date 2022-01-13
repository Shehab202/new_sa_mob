import React, { useEffect, useState } from 'react';
import {
  View,
  Wrapper,
  Swiper,
  responsiveHeight,
  responsiveWidth,
  ScrollView,
  List,
  Icon,
  Navigation,
} from '../../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import Row from './Row';
import { API_ENDPOINT } from '../../../configs';
import Header from '../../../components/Header';
import RowFilter from './RowFilter';
import { Linking } from 'react-native';
import { refreshList } from '../../../actions/list';
import RowCategry from '../Categories/Row';

function Categories(props) {
  const { sliderData } = props;
  console.log("sliderData", sliderData)
  const [select, setSelect] = useState({});
  const [sliderChange, setSliderChange] = useState(false);
  const [first, setFirst] = useState(true);
  useEffect(() => {
    setSliderChange(true);
  }, [select]);

  let onRefresh = () => {
    setSelect({});
    setSliderChange(false);
    setFirst(true);
    props.refreshList(['cate', 'subCate']);
  };

  return (
    <Wrapper>
      <View flex stretch backgroundColor="bg">
        <Header
          title={I18n.t('Categories')}
          hideBack
          showMenu
          showSearch
          showCart
          backgroundColor="white"
        />
        <View
          style={{
            position: 'absolute',
            bottom: 10,
            right: props.rtl ? undefined : 20,
            left: props.rtl ? 20 : undefined,
            zIndex: 201,
          }}>
          <View
            circleRadius={18}
            center
            backgroundColor="#6ED27C"
            elevation={4}
            onPress={() => {
              Linking.openURL(
                'whatsapp://send?phone=' + props.company.whatsappNumber,
              );
            }}>
            <Icon
              name="whatsapp"
              type="FontAwesome"
              size={14}
              color="white"
            />
          </View>
        </View>
        <View flex stretch>
          <ScrollView
            flex
            stretch
            centerX
            onRefresh={() => {
              onRefresh();
            }}>
            {/* <View stretch mt={10}>
              <List
                flatlist
                noLottie={true}
                backgroundColor="transparent"
                // columns={2}
                refreshControl={props.cate}
                idPathInData={'id'}
                horizontal
                rowRenderer={(data, index) => (
                  <RowFilter
                    data={data}
                    index={index}
                    select={select}
                    selectDone={id => {
                      setSelect(id);
                      setSliderChange(false);
                    }}
                  />
                )}
                apiRequest={{
                  url: `${API_ENDPOINT}/category`,
                  params: {},

                  responseResolver: response => {
                    first && response.data.data !== 0
                      ? (setSelect(response.data.data[0]), setFirst(false))
                      : null;
                    return {
                      data: response.data.data,
                      pageCount: response.data.pageCount,
                    };
                  },
                  onError: () => {
                    I18n.t('ui-error-happened');
                  },
                }}
                noResultsLabel={I18n.t('No categories')}
              />
            </View> */}
            {sliderData.length !== 0 ? (
              <View center stretch height={25} mb={10}>
                <Swiper
                  data={sliderData}
                  height={responsiveHeight(25)}
                  width={responsiveWidth(90)}
                  imageHeight={25}
                  imageWidth={90}
                  resizeMode="cover"
                  borderRadius={0}
                  press={true}
                />
              </View>
            ) : null}

            <List
              flatlist
              backgroundColor="transparent"
              // columns={2}
              refreshControl={props.subCate}
              idPathInData={'id'}
              rowRenderer={(data, index) => (
                <RowCategry
                  data={data}
                  index={index}
                  inCat={true}
                  parentId={data.id}
                  select={select}
                  selectDone={id => {
                    setSelect(id);
                    setSliderChange(false);
                  }}
                />
              )}
              apiRequest={{
                url: `${API_ENDPOINT}/category`,
                params: {
                  parent: select.id,
                },
                responseResolver: response => {
                  response.data.data !== 0
                    ? (setSelect(response.data.data[0]))
                    : null;
                  return {
                    data: response.data.data,
                    pageCount: response.data.pageCount,
                  };
                },
                onError: () => {
                  I18n.t('ui-error-happened');
                },
              }}
              noResultsLabel={I18n.t('No categories')}
            />

          </ScrollView>
        </View>
      </View>
    </Wrapper>
  );
}

const mapStateToProps = state => {
  return {
    rtl: state.lang.rtl,
    token: state.auth.token,
    company: state.company.company,
    subCate: state.list.subCate,
    cate: state.list.cate,
    sliderData: state.slider.sliderDataCategory,
    loading: state.slider.loadingCategory,
    error: state.slider.errorCategory,
  };
};

export default connect(
  mapStateToProps,
  { refreshList },
)(Categories);
