import React, { Component } from 'react';
import Modal from 'react-native-modal';
import I18n from 'react-native-i18n';
import { View, Text, Button, Navigation, Image, Icon, TextArea, showError, showSuccess } from '../../ui';
import { connect } from 'react-redux';
import { Platform } from 'react-native';
import axios from 'axios';
import { API_ENDPOINT } from '../../configs';
import { refreshList } from '../../actions/list';

class ModalClientOpinion extends Component {
    state = {
        loading: false,
        text: '',
        error: false,
    };

    submit() {
        if (this.state.error || this.state.text === '') {
            this.setState({ error: true });
            return;
        }
        this.setState({ loading: true });
        axios.post(`${API_ENDPOINT}/clientOpinion`, { opinion: this.state.text }).then(res => {
            this.setState({ loading: false });
            this.props.refreshList(['opList']);
            this.props.onDone();
        }).catch(error => {
            this.setState({ loading: false });
            if (!error.response) {
                showError(I18n.t('ui-networkConnectionError'));
                return;
            } else if (error.response.status === 422) {
                showError(error.response.data.errors[0].msg);
            } else {
                showError(error.response.data.errors);
            }
        })
    }

    render() {
        return (
            <Modal
                isVisible={this.props.visible}
                transparent
                onRequestClose={() => {
                    this.props.changeState(false);
                }}
                avoidKeyboard
                useNativeDriver
                onBackdropPress={() => this.props.changeState(false)}
                onBackButtonPress={() => this.props.changeState(false)}
                style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: 0,
                }}>
                <View
                    stretch
                    center
                    style={{ alignSelf: 'center' }}
                    width={90}
                    backgroundColor="transparent">
                    <View
                        stretch
                        backgroundColor="white"
                        center
                        mt={2}
                        width={90}>
                        <Icon
                            type={'MaterialCommunityIcons'}
                            name={'close-thick'}
                            size={6.5}
                            circleRadius={6}
                            color="secondaryText"
                            pt={Platform.OS === 'ios' ? 3 : undefined}
                            backgroundColor="rgba(114,124,142,0.2)"
                            m={4}
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                            }}
                            onPress={() => {
                                this.props.changeState(false);
                            }}
                        />
                        <Text pt={5} pb={5} color="primaryText" bold size={7}>
                            {I18n.t('writeYourOpinion')}
                        </Text>
                        <TextArea stretch height={30} bw={1} mh={5} bc="#D9D9D9" borderRadius={0} placeholder={I18n.t('writeHere')}
                            placeholderColor="secondaryText" onChange={(text) => {
                                if (text === '') {
                                    this.setState({ text, error: true });
                                }
                                else {
                                    this.setState({ text, error: false });
                                }
                            }} error={this.state.error ? I18n.t('required') : undefined} />
                        <Button
                            title={I18n.t('Send')}
                            stretch
                            mh={5}
                            height={7}
                            processing={this.state.loading}
                            touchableOpacity
                            mb={6} mt={5}
                            bw={0}
                            onPress={() => {
                                this.submit();
                            }}
                        />
                    </View>
                </View>
            </Modal>
        );
    }
}

const mapStateToProps = state => {
    return {
        rtl: state.lang.rtl,
    };
};

export default connect(
    mapStateToProps,
    { refreshList },
)(ModalClientOpinion);
