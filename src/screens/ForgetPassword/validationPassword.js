import * as yup from 'yup';
import I18n from 'react-native-i18n';

export const validationSchema = values => {
  return yup.object().shape({
    password: yup
      .string()
      .required(`${I18n.t('passwordV')} ${I18n.t('required1')}`)
      .min(
        6,
        `${I18n.t('passwordV')} ${I18n.t('password_length')} 6 ${I18n.t(
          'chars_and_numbers',
        )}`,
      ),

    r_password: yup
      .string()
      .oneOf([values.password], I18n.t('must_match'))
      .required(`${I18n.t('confirm password')} ${I18n.t('required1')}`),
  });
};
