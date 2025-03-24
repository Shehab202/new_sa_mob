import React, { useEffect, useRef, useState } from "react";
import { View, TextInput } from 'react-native';
import { useSelector } from "react-redux";
import colors from "../Utils/colors";
import defaultStyles from "../Utils/defaultStyles";
import { convertArabicToEnglishNumbers } from "../Utils/HelperFunctions";

const CodeInput = (props) => {
    const rtl = useSelector(state => state.lang.rtl);
    const [code, setCode] = useState(new Array(props.size || 4).fill(''));
    const inputRefs = useRef(new Array(props.size || 4).fill({}));
    const inpRef = useRef();

    const handleInput = (_text, index) => {
        let text = convertArabicToEnglishNumbers(_text);
        let _code = code.slice();
        if (text) {
            _code[index] = text;
            setCode([..._code]);
            if (props.onChange) {
                _code = _code.join('');
                _code = _code.toString();
                _code = _code.replace(/,/g, '');
                props.onChange(_code);
            }
            if (index + 1 >= (props.size || 4)) {
                inputRefs.current[inputRefs.current.length - 1].blur();
                if (props.onDone && _code.length === (props.size || 4)) {
                    props.onDone(_code);
                }
                return;
            }
            inputRefs.current[index + 1].focus();
        }
        else {
            _code[index] = text;
            inputRefs.current[index === 0 ? 0 : index - 1].focus();
            setCode([..._code]);
            if (props.onChange) {
                _code = _code.join('');
                _code = _code.toString();
                _code = _code.replace(/,/g, '');
                props.onChange(_code);
            }
        }
    }

    const renderInput = () => {
        let inputs = new Array(props.size || 4).fill({});
        let render = inputs.map((item, index) => {
            return (
                <TextInput key={`id_${index}`} placeholder="-" placeholderTextColor={defaultStyles.inputPlaceholderColor} cursorColor={"white"}
                    ref={r => inputRefs.current[index] = r} onChangeText={(text) => handleInput(text, index)}
                    style={[defaultStyles.input, defaultStyles.inputContainer, props.codeStyle, { textAlign: 'center' }]} maxLength={1} keyboardType="number-pad"
                    autoFocus={index === 0}
                />
            );
        })

        return render;
    }

    return (
        <View style={[{ justifyContent: 'space-between', alignSelf: 'stretch', alignItems: 'center', flexDirection: rtl ? 'row-reverse' : 'row' }, props.style]}>
            {renderInput()}
        </View>
    );

}

export default CodeInput;