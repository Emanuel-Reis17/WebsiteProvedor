import styled from "styled-components";
import { Link } from "react-router";

import { devices } from "@utils/mediaQueries";
import Block from "@components/Block";
import Title from "@components/Title";

const QuickAccessStyle = styled.div`
    width: calc(100% / 3 - 10px);

    @media ${devices.mobileL} {
      width: 100%;
    }
`;

const QuickAccess = ({ icon, link, children, ...props }) => {
  return (
    <QuickAccessStyle { ...props }>
      <Link to={link}>
        <Block border='var(--color-yale-blue)'>
          {icon}
          <Title color='var(--color-delft-blue)' fontSize='1em'>{children}</Title>
        </Block>
      </Link>
    </QuickAccessStyle>
  );
}

export default QuickAccess;
