/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import {Text, View} from '../../../ui';
import {connect} from 'react-redux';

function RowFilter(props) {
  const {data, select, selectDone, rtl} = props;

  return (
    <View
      onPress={() => {
        selectDone(data);
      }}
      mh={3}
      mb={1}
      pv={3}
      ph={10}
      borderRadius={15}
      style={{transform: [{scaleX: rtl ? -1 : 1}]}}
      stretch
      backgroundColor={select.id === data.id ? 'secondary' : 'white'}>
      <Text
        size={8}
        color={select.id === data.id ? 'white' : 'gray'}
        style={{textAlign: 'center'}}>
        {data.name}
      </Text>
    </View>
  );
}

const mapStateToProps = state => {
  return {
    rtl: state.lang.rtl,
  };
};
export default connect(
  mapStateToProps,
  {},
)(RowFilter);
