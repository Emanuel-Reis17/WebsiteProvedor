import styled from "styled-components";
import { devices } from "@utils/mediaQueries";

const TitleStyle = styled.h1`
    text-align: ${ props => props.align ? props.align : 'left' };
    color: ${ props => props.color ? props.color : 'white' };
    font: normal 700 ${ props => props.fontSize ? props.fontSize : '2em' } var(--font-tasa);
    
    @media ${devices.mobileL} {
        font-size: clamp( 1.5rem, 2.5vw, ${ props => props.fontSize ? props.fontSize : '2em' });
    }
`;

const Title = ({ color, fontSize, align, children }) => {
    return (
        <TitleStyle color={color} align={align} fontSize={fontSize}>{ children }</TitleStyle>
    );
}

export default Title;
