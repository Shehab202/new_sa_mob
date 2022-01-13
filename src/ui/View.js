/* eslint-disable prettier/prettier */
import React, {PureComponent} from 'react';
import {View as RNView, TouchableOpacity} from 'react-native';
import {RectButton} from 'react-native-gesture-handler';
import {connect} from 'react-redux';
import LinearGradient from 'react-native-linear-gradient';

import {
  BasePropTypes,
  dimensionsStyles,
  selfLayoutStyles,
  childrenLayoutStyles,
  backgroundColorStyles,
  elevationStyles,
  paddingStyles,
  marginStyles,
  borderStyles,
  borderRadiusStyles,
  overflowStyles,
} from './Base';
import { ref } from 'yup';

class View extends PureComponent {
  static propTypes = {
    ...BasePropTypes,
  };


  componentDidMount(){
    if(this.props.onRef){
      console.log("VVVVVVVV REFFFF")
      this.props.onRef(this)
    }
  }
  render() {
    const {
      onLayout,
      style,
      onPress,
      touchableOpacity,
      children,
      width,
      height,
      equalSize,
      circleRadius,
      flex,
      flexInnerTouchable,
      stretch,
      stretchInnerTouchable,
      linearBackgroundGradient,
      disabled,
      colorLinear,
    } = this.props;

    const Container = touchableOpacity ? TouchableOpacity : RectButton;

    const node = onPress ? (
      <Container
        // borderless={!linearBackgroundGradient}
        onPress={onPress}
        activeOpacity={disabled ? 1 : 0.1}
        style={[
          childrenLayoutStyles(this.props),
          overflowStyles(this.props),
          paddingStyles(this.props),
          {
            flex:
              flex || flexInnerTouchable || height || equalSize || circleRadius
                ? 1
                : null,
            alignSelf:
              stretch ||
              stretchInnerTouchable ||
              width ||
              equalSize ||
              circleRadius
                ? 'stretch'
                : null,
          },
        ]}>
        {children}
      </Container>
    ) : (
      children
    );

    const ViewContainer = linearBackgroundGradient ? LinearGradient : RNView;

    return (
      <ViewContainer
        onLayout={onLayout}
        {...(linearBackgroundGradient || {})}
        colors={colorLinear ? colorLinear : this.props.halfLinear1 ? ['#E93A3A', '#E12D3E'] : this.props.halfLinear2 ? ['#E12D3E', '#D81E42'] : ['#E93A3A', '#D81E42']}
        style={[
          dimensionsStyles(this.props),
          selfLayoutStyles(this.props),
          !onPress ? childrenLayoutStyles(this.props) : undefined,
          backgroundColorStyles(this.props),
          overflowStyles(this.props),
          !onPress ? paddingStyles(this.props) : undefined,
          marginStyles(this.props),
          borderStyles(this.props),
          borderRadiusStyles(this.props),
          elevationStyles(this.props),
          style,
        ]}>
        {node}
      </ViewContainer>
    );
  }
}

const mapStateToProps = (state) => ({
  rtl: state.lang.rtl,
});

export default connect(mapStateToProps)(View);
