import styled from "styled-components";

const BlockStyle = styled.div`
    /* position: ; */
    background-color: ${ props => props.bg ? props.bg : 'white' };
    padding: 20px;
    border: 1px solid ${ props => props.border ? props.border : 'transparent' };
    border-radius: ${ props => props.rounded ? props.rounded : '13px' };
    box-shadow: ${ props => props.shadow ? '0px 0px 20px #00000014' : 'none' };
`;

const Block = ({ children, ...props }) => {
    return (
        <BlockStyle { ...props }>
            { children }
        </BlockStyle>
    )
}

export default Block;
