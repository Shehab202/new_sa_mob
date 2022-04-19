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
import { API_ENDPOINT } from '../../../configs';
import Header from '../../../components/Header';
import RowFilter from './RowFilter';
import { Linking } from 'react-native';
import { refreshList } from '../../../actions/list';
import Row from '../Home/Row';
import ModalSoon from '../../../components/Modal/ModalSoon';
import Communications from 'react-native-communications';

function Categories(props) {
  const { sliderData, company, token } = props;
  console.log("sliderData", sliderData)
  const [visibleModalSoon, setVisibleModalSoon] = useState(false);

  let onRefresh = () => {
    props.refreshList(['cate']);
  };

  return (
    <Wrapper>
      <View flex stretch backgroundColor="bg">
        <View
          style={{
            position: 'absolute',
            bottom: 10,
            right: props.rtl ? undefined : 20,
            left: props.rtl ? 20 : undefined,
            zIndex: 201,
          }}>
          {company.socialLinks.findIndex(x => x.key === "WHATSAPP") !== -1 ? <View
            circleRadius={12}
            center
            backgroundColor="#38C94C"
            elevation={4}
            onPress={() => {
              Linking.openURL(
                'whatsapp://send?phone=' + (company.socialLinks.find(x => x.key === "WHATSAPP"))?.value,
              );
            }}>
            <Icon name="whatsapp" type="FontAwesome" size={12} color="white" />
          </View> : null}
          {company.phones && company.phones.length > 0 ? <View
            mt={4}
            circleRadius={12}
            center
            backgroundColor="secondary"
            elevation={4}
            onPress={() => {
              Communications.phonecall(`${company.phones[0]}`, true);
            }}>
            <Icon name="phone" type="FontAwesome" size={11} color="white" />
          </View> : null}
        </View>
        <Header
          hideBack
          showMenu
          showSearch
          homeImage
          showCart
          backgroundColor="white"
        />
        <ScrollView
          flex
          stretch
          centerX
          onRefresh={() => {
            onRefresh();
          }}>
          {sliderData.length !== 0 ? (
            <View center stretch height={30} mt={6} mb={4}>
              <Swiper
                data={sliderData}
                height={responsiveHeight(30)}
                width={responsiveWidth(95)}
                imageHeight={30}
                imageWidth={95}
                resizeMode="cover"
                borderRadius={15}
                press={true}
              />
            </View>
          ) : null}

          {token ? <View stretch mh={25} btw={1} bc="#E2E2E2" mt={4} mb={4} /> : null}

          <List
            flatlist
            backgroundColor="transparent"
            // columns={2}
            ph={5}
            pt={!token ? 4 : 0}
            refreshControl={props.cate}
            idPathInData={'id'}
            rowRenderer={(data, index) => (
              <Row data={data} showSoonModal={() => {
                setVisibleModalSoon(true);
              }} />
            )}
            apiRequest={{
              url: `${API_ENDPOINT}/category`,
              params: {
              },
              responseResolver: response => {
                return {
                  data: response.data.data,
                  pageCount: response.data.pageCount,
                };
              },
              onError: () => {
                I18n.t('ui-error-happened');
              },
            }}
            noResultsLabel={I18n.t('noCategories')}
          />

        </ScrollView>
      </View>
      <ModalSoon
        visible={visibleModalSoon}
        changeState={() => {
          setVisibleModalSoon(false);
        }}
      />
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
    sliderData: state.slider.sliderData,
    loading: state.slider.loadingCategory,
    error: state.slider.errorCategory,
  };
};

export default connect(
  mapStateToProps,
  { refreshList },
)(Categories);
