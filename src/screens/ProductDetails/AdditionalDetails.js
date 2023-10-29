import React from 'react';
import { View, Image, ScrollView, Text, Wrapper } from '../../ui';
import Header from '../../components/Header';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import { connect } from 'react-redux';

const AdditionalDetails = (props) => {

    let showWarranty = () => {
        if (props.details && props.details.length > 0) {
            let all = props.details.map((item, index) => {
                return (
                    <View stretch mb={6}>
                        <Text color="primary" size={7}>{item.title}</Text>
                        {props.details[index].description.map((item2, index2) => (
                            <Text color="secondaryText" size={6.5} mt={2}>{typeof item2 === 'object' ? props.rtl ? item2.ar : item2.en : item2}</Text>
                        ))}
                    </View>
                );
            });
            return (
                <>
                    {all}
                </>
            );
        }
        return;
    }

    let showTabs = () => {
        if (props.details && props.details.length > 0) {
            let all = props.details.map((item, index) => {
                return (
                    <View stretch>
                        <Text color="secondaryText" size={6.5}>{item ? typeof item.name === 'object' ? props.rtl ? item.name.ar : item.name.en : item.name : ''}</Text>
                    </View>
                );
            });
            return (
                <>
                    {all}
                </>
            );
        }
        return;
    }

    return (
        <Wrapper>
            <Header title={props.title} />
            <ScrollView flex stretch backgroundColor='bg' pt={4} ph={5}>
                {props.type === 'warranty' ? showWarranty() : showTabs()}
            </ScrollView>
        </Wrapper>
    );
}

const mapStateToProps = (state) => {
    return {
        company: state.company.company,
        rtl: state.lang.rtl,
    };
};

export default connect(mapStateToProps, {})(AdditionalDetails);