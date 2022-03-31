import React, { useEffect, useState } from 'react';
import { View, Image, ScrollView, Text, Wrapper, List, Icon } from '../../ui';
import Header from '../../components/Header';
import I18n from 'react-native-i18n';
import colors from '../../ui/defaults/colors';
import { connect } from 'react-redux';

const Row = (props) => {
    const [opened, setOpened] = useState(props.id === props.data._id);

    useEffect(() => {
        // console.log("FAQ ROW:::: ", props.data);
        setOpened(props.id === props.data._id);
    }, [props.id]);

    return (
        <View stretch mh={4} mb={2}>
            <View stretch backgroundColor='white' ph={4} pv={3} row spaceBetween onPress={() => {
                setOpened(!opened);
                props.setId(opened ? null : props.data._id);
            }}>
                <View flex stretch>
                    <Text color="priamryText" bold size={6.5} mt={-2}>{typeof props.data.question === 'string' ? props.data.question :
                        props.rtl ? props.data.question.ar : props.data.question.en}</Text>
                </View>
                <Icon name={opened ? "keyboard-arrow-up" : "keyboard-arrow-down"} type="MaterialIcons" color={opened ? "#6B6B6B" : "thirdly"} size={12} />
            </View>
            {opened ? <View mt={2} stretch bw={1} bc="#DEDEDE" backgroundColor='white' ph={4} pv={3} mb={1}>
                <Text color="secondaryText" size={6}>{typeof props.data.answer === 'string' ? props.data.answer :
                    props.rtl ? props.data.answer.ar : props.data.answer.en}</Text>
            </View> : null}
        </View>
    );
}

const FAQ = (props) => {
    const { company, rtl } = props;
    const [fId, setFId] = useState(null);

    useEffect(() => {
        if (company.commonQuestions && company.commonQuestions.length > 0) {
            setFId(company.commonQuestions[0]._id);
        }
    }, [company]);

    return (
        <Wrapper>
            <View flex stretch backgroundColor="bg">
                <Header
                    backgroundColor="white"
                    title={I18n.t('commonQuestions')}
                />
                <List
                    flatlist
                    backgroundColor="transparent"
                    pb={5}
                    pt={4}
                    stopRefresh
                    // idPathInData={'id'}
                    rowRenderer={(data, index) =>
                        <Row
                            data={data}
                            index={index}
                            id={fId}
                            rtl={rtl}
                            setId={(id) => {
                                setFId(id);
                            }}
                        />}
                    data={[...company.commonQuestions]}
                />
            </View>
        </Wrapper>
    );
};
const mapStateToProps = (state) => {
    return {
        company: state.company.company,
        rtl: state.lang.rtl,
    };
};

export default connect(mapStateToProps, {})(FAQ);
