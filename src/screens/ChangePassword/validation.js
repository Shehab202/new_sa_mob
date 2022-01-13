import * as yup from 'yup';
import i18n from 'react-native-i18n';

export const validationSchema = values => {
  return yup.object().shape({
    currentPassword: yup.string().required(`${i18n.t('required1')}`),
    newPassword: yup
      .string()
      .required(`${i18n.t('required1')}`)
      .min(
        6,
        `${i18n.t('newPassword1V')} ${i18n.t('password_length')} 6 ${i18n.t('chars_and_numbers')}`,
      ),
    confirmedNewPassword: yup
      .string()
      .oneOf([values.newPassword], `${i18n.t('must_match')}`)
      .required(`${i18n.t('required')}`),
  });
};
