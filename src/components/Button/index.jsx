import styled from "styled-components";

const ButtonStyle = styled.button`
    display: inline-flex;
    justify-content: center;
    align-items: center;
    gap: 7px;
    background-color: ${ props => props.filled ? props.filled : 'transparent' };
    color: ${ props => props.color ? props.color: 'white' };
    font: normal 500 ${ props => props.fontSize ? props.fontSize : '1em' } var(--font-tasa);
    width: ${ props => props.size ? props.size : 'fit-content' };
    padding: 9px 17px;
    border: 1px solid ${ props => props.border ? props.border : 'transparent'};
    border-radius: 50px;
    cursor: pointer;
    transition: all 100ms ease;

    &:hover {
        opacity: 0.8;
        scale: 0.98;
    }
`;

const Button = ({ filled, color, fontSize, size, border, children, ...props }) => {
    return (
        <ButtonStyle
            filled={filled}
            color={color}
            fontSize={fontSize}
            size={size}
            border={border}
            { ...props }
        >
            {children}
        </ButtonStyle>
    )
}

export default Button;
