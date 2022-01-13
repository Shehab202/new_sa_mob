import React, { Component } from 'react';
import { View, ScrollView, Image, Wrapper } from '../../ui';
import { connect } from 'react-redux';
import Header from '.././../components/Header';
import I18n from 'react-native-i18n';
import { UserData } from '../../actions/authActions';
import Email from './Email';
import NewPassword from './NewPassword';
import Code from './Code';
import colors from '../../ui/defaults/colors';

class ForgetPassword extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: '',
      emailflag: true,
      code: false,
      password: false,
      loading: false,
    };
  }

  render() {
    return (
      <Wrapper loading={this.state.loading}>
        <View flex stretch backgroundColor="bg">
          <Header backgroundColor="white" title={I18n.t('Forgot your password ?')} />
          <ScrollView stretch center backgroundColor="bg">
            <View stretch backgroundColor={"white"} center>
              <Image
                source={require('../../assets/images/lock.png')}
                height={20}
                width={25}
                resizeMode="stretch"
                mv={20}
              />
            </View>
            <View flex stretch mh={1} mv={5} center>
              {this.state.emailflag && (
                <Email
                  onDone={email => {
                    this.setState({
                      email: email,
                      emailflag: false,
                      code: true,
                    });
                  }}
                  onLoading={loading => {
                    this.setState({ loading });
                  }}
                />
              )}

              {this.state.code && (
                <Code
                  onDone={() => {
                    this.setState({
                      code: false,
                      password: true,
                    });
                  }}
                  email={this.state.email}
                  onLoading={loading => {
                    this.setState({ loading });
                  }}
                />
              )}

              {this.state.password && (
                <NewPassword
                  onDone={(data, remeber) => {
                    this.setState({
                      password: false,
                    });
                    this.props.UserData(data, true);
                  }}
                  email={this.state.email}
                  onLoading={loading => {
                    this.setState({ loading });
                  }}
                />
              )}
            </View>
          </ScrollView>
        </View>
      </Wrapper>
    );
  }
}

const mapToStateProps = state => ({
  isRTL: state.lang.rtl,
  lang: state.lang.lang,
});

export default connect(
  mapToStateProps,
  { UserData },
)(ForgetPassword);
