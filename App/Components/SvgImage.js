import { scaledHeight, scaledWidth } from "../Utils/responsiveUtils";

const SvgImage = (props) => {

    const { width, height, equalSize, name } = props;
    const Name = name;

    return (
        <Name width={equalSize ? scaledWidth(equalSize) : width ? scaledWidth(width) : undefined}
            height={equalSize ? scaledWidth(equalSize) : height ? scaledHeight(height) : undefined} style={props.style} />
    );
}

export default SvgImage;