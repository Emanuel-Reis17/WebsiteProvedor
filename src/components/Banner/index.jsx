import styled from "styled-components";
import Container from "@components/Container";
import { devices } from "@utils/mediaQueries";

const BannerStyle = styled.section`
  background-image: url(${ props => props.img });
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  width: 100%;
`;

const BannerContent = styled.div`
  display: flex;
  justify-content: space-between;
  flex-flow: row wrap;
  gap: 20px;
  align-items: center;
  height: 600px;

  
  @media ${devices.laptop} {
    height: 400px;

    div:nth-child(2) {
        display: none;
    }
  }
`;

const Banner = ({ img, children }) => {
    return (
        <BannerStyle img={img}>
            <Container>
                <BannerContent>
                    {children}
                </BannerContent>
            </Container>
        </BannerStyle>
    )
}

export default Banner;
