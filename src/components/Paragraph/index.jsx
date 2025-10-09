import styled from "styled-components";

const ParagraphStyle = styled.p`
    text-align: ${props => props.align ? props.align : 'left'};
    color: ${props => props.color ? props.color : 'black'};
    font: normal 300 ${props => props.fontSize ? props.fontSize : '1em'} var(--font-tasa);
`;

const Paragraph = ({ color, fontSize, align, children }) => {
  return (
    <ParagraphStyle color={color} fontSize={fontSize} align={align}>{children}</ParagraphStyle>
  )
}

export default Paragraph;
