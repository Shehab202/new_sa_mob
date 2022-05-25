import {Platform} from 'react-native';

export default {
  // normal: 'Helvetica Neue W23 for SKY Reg',
  normal: Platform.OS === 'ios' ? 'Dubai-Medium' : 'Helvetica_Neue_LT_Arabic',
  bold: Platform.OS === 'ios' ? 'Dubai-Bold' : 'helvetica-neue-w23-for-sky-bd',
  boldIsStyle: true,
};
// 'Dubai-Medium'
// 'Dubai-Bold'

// Cairo-SemiBold
// 'Cairo-Bold'
