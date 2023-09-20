import * as yup from 'yup';
import I18n from 'react-native-i18n';

const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/;

export const validationSchema = values => {
  return yup.object().shape({
    name: yup.string().required(`${I18n.t('required')}`)
      .min(
        3,
        `${I18n.t('nameValidation')}`,
      ),
    // email: yup
    //   .string()
    //   .required(`${I18n.t('required')}`)
    //   .email(`${I18n.t('E-mail')} ${I18n.t('not_valid')}`),
    phone: values.phone
      ? yup
        .string()
        .matches(
          phoneRegExp,
          `${I18n.t('Telephone number')} ${I18n.t('not_valid')}`,
        ).min(
          9,
          `${I18n.t('Telephone number')} ${I18n.t('not_valid')}`,
        )
        .max(
          14,
          `${I18n.t('Telephone number')} ${I18n.t('not_valid')}`
        )
      : yup.string().required(`${I18n.t('required')}`)
        .min(
          9,
          `${I18n.t('Telephone number')} ${I18n.t('not_valid')}`,
        )
        .max(
          14,
          `${I18n.t('Telephone number')} ${I18n.t('not_valid')}`
        ),
  });
};
