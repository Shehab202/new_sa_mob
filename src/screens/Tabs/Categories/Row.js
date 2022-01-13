/* eslint-disable react-native/no-inline-styles */
import React from 'react';
import { Text, View, Image, Navigation } from '../../../ui';
import { connect } from 'react-redux';
import { API_ENDPOINT } from '../../../configs';
import LinearGradient from 'react-native-linear-gradient';

function Row(props) {
  const { data } = props;
  return (
    <View
      key={data.id}
      onPress={() => {
        console.log("----------------------------- +++ 111111111111111", data.id, props.parentId)
        data.hasChild
          ? Navigation.push({
            name: 'SubCategory',
            passProps: { data: data, name: data.name, hasSizes: data.hasSizes },
          })
          : Navigation.push({
            name: 'Category',
            passProps: { id: data.id, parentId: props.parentId, name: data.name, hasSizes: data.hasSizes },
          });
      }}
      m={2}
      stretch>
      <Image
        source={{ uri: `${API_ENDPOINT}${data.image}` }}
        height={20}
        stretch
        centerX>
        <LinearGradient
          style={{
            width: '100%',
            height: '100%',
            position: 'absolute',
          }}
          start={{ x: 0, y: 1 }} end={{ x: 0, y: 0.5 }}
          colors={props.inCat ? ['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.1)'] : ['rgba(45,45,45,.1)', 'rgba(45,45,45,.42)', 'rgba(0,113,188,.1)',]}
        />
        <View style={{ position: 'absolute', bottom: 4, alignSlef: 'center' }}>
          <Text size={7} color="white" style={{ textAlign: 'center' }}>
            {data.name}
          </Text>
        </View>
      </Image>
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
)(Row);
