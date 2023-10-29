import React, { useEffect } from 'react';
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
} from '../../ui';
import { connect } from 'react-redux';
import I18n from 'react-native-i18n';
import Row from '../Tabs/Categories/Row';
import { API_ENDPOINT } from '../../configs';
import Header from '../../components/Header';
import { Linking } from 'react-native';

function SubCategory(props) {
  useEffect(() => { }, []);

  return (
    <Wrapper>
      <View flex stretch backgroundColor="bg">
        <Header backgroundColor="white" title={props.data.name} showCart showSearch />
        <View style={{
          position: 'absolute', bottom: 10, right: props.rtl ? undefined : 20,
          left: props.rtl ? 20 : undefined, zIndex: 201
        }}>
          <View circleRadius={18} center backgroundColor="#6ED27C" elevation={4} onPress={() => {
            Linking.openURL('whatsapp://send?phone=' + props.company.whatsappNumber);
          }}>
            <Icon name="whatsapp" type="FontAwesome" size={14} color="white" />
          </View>
        </View>
        <View flex stretch>
          <ScrollView flex stretch centerX>
            {props.data.slider && props.data.slider.length !== 0 ? (
              <View center stretch height={25} mv={10}>
                <Swiper
                  data={props.data.slider}
                  height={responsiveHeight(25)}
                  width={responsiveWidth(90)}
                  imageHeight={25}
                  imageWidth={90}
                  resizeMode="cover"
                />
              </View>
            ) : null}

            <List
              flatlist
              backgroundColor="transparent"
              // columns={2}
              // refreshControl={props.auction}
              idPathInData={'id'}
              rowRenderer={(data1, index) => <Row data={data1} index={index} parentId={props.data.id ? props.data.id : props.data._id} />}
              apiRequest={{
                url: `${API_ENDPOINT}/sub-category`,
                params: {
                  parent: props.data.id ? props.data.id : props.data._id,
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
              noResultsLabel={I18n.t('No sub categories')}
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
  };
};

export default connect(
  mapStateToProps,
  {},
)(SubCategory);
