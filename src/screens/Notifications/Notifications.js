import React, { Component } from 'react';
import { View, List, ScrollView, Wrapper, Image, Text } from '../../ui';
import { connect } from 'react-redux';
import { API_ENDPOINT } from '../../configs';
import I18n from 'react-native-i18n';
import Header from '../../components/Header';
import Row from './Row';

class Notifications extends Component {
  constructor(props) {
    super(props);

    this.state = {};
  }

  render() {
    return (
      // stopWave
      <Wrapper>
        <View flex stretch backgroundColor="bg">
          <Header backgroundColor="white" title={I18n.t('Notifications')} />
          <List
            flatlist
            backgroundColor="transparent"
            refreshControl={this.props.notificationList}
            idPathInData={'id'}
            rowRenderer={(data, index) => <Row data={data} index={index} />}
            apiRequest={{
              url: `${API_ENDPOINT}/notif`,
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
            //noResultsLabel={I18n.t('There are no current notification')}
            noResultsComponent={<View flex stretch center>
              {/* <Image width={40} height={25} source={require('../../assets/images/noNotif.png')} /> */}
              <Text color="thirdly">{I18n.t('There are no current notification')}</Text>
            </View>}
          />
        </View>
      </Wrapper>
    );
  }
}

const mapStateToProps = state => {
  return {
    rtl: state.lang.rtl,
    notificationList: state.list.notificationList,
  };
};

export default connect(
  mapStateToProps,
  {},
)(Notifications);
