import React, {Component} from 'react';

import {View, Text} from '../ui';
import {connect} from 'react-redux';

class TabBar extends Component {
  render() {
    console.log('this.props.data ', this.props.data);
    return (
      <View stretch mb={3} pv={2} btw={1} bbw={1} bc="#254A77" mv={2} mh={5}>
        <View stretch row spaceAround pv={3} borderRadius={11}>
          {this.props.data.map((item, index) => {
            return (
              <View
                // flex
                stretch
                // width={100 / this.props.data.length}
                center
                // touchableOpacity
                onPress={() => {
                  this.props.onSetOrdersType(item.id);
                }}
                blw={index === 1 ? 1 : 0}
                brw={index === 1 ? 1 : 0}
                ph={index === 1 ?5:0}
                bc="#254A77">
                <Text
                  // bold
                  size={5.5}
                  color={
                    this.props.ordersType === item.id ? 'secondary' : '#8097B2'
                  }>
                  {item.name}
                </Text>
              </View>
            );
          })}
        </View>
      </View>
    );
  }
}

const mapStateToProps = state => {
  return {
    rtl: state.lang.rtl,
    lang: state.lang.lang,
  };
};

export default connect(mapStateToProps)(TabBar);
