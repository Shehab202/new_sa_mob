/* eslint-disable quotes */
/* eslint-disable react-native/no-inline-styles */
import React, {Component} from 'react';
import {connect} from 'react-redux';
import I18n from 'react-native-i18n';
import {FlatList} from 'react-native-gesture-handler';
import {View, Text, Input, Icon, Navigation, Image, Wrapper} from '../../ui';
import axios from 'axios';
import {GOOGLE_PLACES_APIKEY} from '../../configs';
import {Platform} from 'react-native';
import Indicator from '../../ui/Indicator';
import colors from '../../ui/defaults/colors';

class Suggestions extends Component {
  constructor(props) {
    super(props);

    this.state = {
      data: null,
      target: null,
      location: null,
      loading: false,
    };
    this.inpRef = null;
  }

  componentDidMount() {
    // this.inpRef.focus();
  }

  searchLocation(query) {
    this.setState({loading: true});
    setTimeout(() => {
      try {
        axios
          .get(
            `https://maps.googleapis.com/maps/api/place/autocomplete/json?&input=${encodeURIComponent(
              query,
            )}&key=${GOOGLE_PLACES_APIKEY}&inputtype=textquery&fields=geometry,name&language=${
              this.props.lang
            }`,
          )
          .then(res => {
            this.setState({data: res.data.predictions});
            this.setState({loading: false});
          })
          .catch(error => {
            this.setState({loading: false});
          });
      } catch (error) {
        this.setState({loading: false});
      }
    }, 2000);
  }

  renderSuggestion = row => (
    <View
      flex
      stretch
      row
      pv={5}
      ph={5}
      bbw={1}
      bc="#A1A1A1"
      onPress={() => {
        this.props.setLocation(row.description);
        Navigation.pop();
      }}>
      <Icon name="map-marker" type="FontAwesome"  size={8}/>
      <Text flex ph={5} color={colors.secondary}>
        {row.description}
      </Text>
    </View>
  );

  render() {
    const {data, loading} = this.state;
    return (
      <Wrapper loading={false}>
        <View flex stretch testConnection>
          <Image
            style={{height: '100%', width: '100%'}}
            source={require('../../assets/images/SEARCHLOCATION.png')}
            resizeMood="stretch">
            <View
              flex
              stretch
              backgroundColor="transparent"
              centerX
              width={100}>
              {/* <Header lessHeader backgroundColor="white" hideSearch hideNotifications hideShare hideChat noElevation/> */}
              <View stretch mv={8} mr={10} ml={5} row>
                <Icon
                  flip
                  name={
                    Platform.OS === 'ios' ? 'ios-arrow-back' : 'md-arrow-back'
                  }
                  type="Ionicons"
                  onPress={() => {
                    Navigation.pop();
                  }}
                  color={'black'}
                  size={12}
                  p={4}
                />
                <Input
                  flex
                  ph={8}
                  backgroundColor={'white'}
                  elevation={5}
                  height={8}
                  ref={r => (this.inpRef = r)}
                  rightItems={
                    <Icon name="search1" type="AntDesign" color="gray" mr={4} size={10} />
                  }
                  size={7}
                  placeholder={I18n.t(`I'm looking for the place`)}
                  onChange={text => {
                    this.searchLocation(text);
                    if (text.length > 0) {
                      this.setState({searching: true});
                    }
                  }}
                />
              </View>

              <View flex stretch center>
                {data ? (
                  <FlatList
                    style={{width: '100%'}}
                    showsVerticalScrollIndicator={false}
                    keyExtractor={item => item.id}
                    renderItem={({item}) => this.renderSuggestion(item)}
                    data={data}
                  />
                ) : (
                  <View flex stretch center>
                    {loading ? (
                      <Indicator />
                    ) : (
                      <Text bold center>
                        {I18n.t('There is no address')}
                      </Text>
                    )}
                  </View>
                )}
              </View>
            </View>
          </Image>
        </View>
      </Wrapper>
    );
  }
}

const mapStateToProps = state => ({
  lang: state.lang.lang,
  rtl: state.lang.rtl,
});

export default connect(mapStateToProps)(Suggestions);
