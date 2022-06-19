import React, { Component, useState } from 'react';
import Header from '../../components/Header';
import { List, View, Wrapper } from '../../ui';
import I18n from 'react-native-i18n';
import Map from './Map';
import Row from './Row';
import { API_ENDPOINT } from '../../configs';

const MyBranches = () => {
    const [data, setData] = useState([]);
    const [selected, setSelected] = useState(null);
    const [goMap, setGoMap] = useState(null);

    return (
        <Wrapper>
        <View flex stretch backgroundColor="bg">
            <Header backgroundColor="white" title={I18n.t('Our branches')} />
            <Map data={data} selected={selected} goMap={goMap} />
            <List
                flatlist
                backgroundColor="transparent"
                pb={5}
                idPathInData={'id'}
                rowRenderer={(data, index) =>
                    <Row
                        data={data}
                        index={index}
                        onSelected={(x) => setSelected(x)}
                        goMap={(x) => {
                            setSelected(x)
                            setGoMap(x)
                        }}
                    />}
                apiRequest={{
                    url: `${API_ENDPOINT}/branches`,
                    responseResolver: response => {
                        if (response.data.data.length > 0)
                            setData(response.data.data)
                        return {
                            data: response.data.data,
                            pageCount: response.data.pageCount,
                        };
                    },
                    onError: error => {
                        I18n.t('ui-error-happened');
                    },
                }}
            />
        </View>
        </Wrapper>
    );
};

export default MyBranches;
