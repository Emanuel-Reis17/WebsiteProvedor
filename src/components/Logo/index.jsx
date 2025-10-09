import styled from "styled-components";

const LogoStyle = styled.h1`
    letter-spacing: -1px;
    color: ${ props => props.$mode ? 'var(--color-sapphire)' : 'white' };
    font: normal 700 1.7em var(--font-tasa);

`;

const Logo = ({ mode }) => {
  return (
    <LogoStyle $mode={mode}>WISEFIBER</LogoStyle>
  )
}

export default Logo;
