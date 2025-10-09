import styled from "styled-components";
import { Link } from "react-router";

import FooterList from "@components/FooterList";
import Button from "@components/Button";
import Logo from "@components/Logo"

import data from "@assets/data/footer.json";
import Whatsapp from "@assets/imgs/whatsapp-white.png";
import { ArrowUp, ExternalLink } from "lucide-react";
import { devices } from "@utils/mediaQueries";

const FooterStyle = styled.footer`
  background-color: var(--color-oxford-blue-2);
  width: 100%;
  min-height: 600px;
`;

const FooterContainer = styled.section`
  max-width: 1440px;
  margin: auto;
  padding: 20px;
`;

const FooterTop = styled.div`
  display: flex;
  justify-content: space-between;
  flex-flow: row wrap-reverse;
  align-self: center;
  gap: 30px;
  width: 100%;
  padding: 20px 0 40px 0;
  border-bottom: 1px solid var(--color-oxford-blue);

  /* @media ${devices.tablet} */
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-flow: row wrap;
  align-items: center;
  gap: 20px;

  @media ${devices.mobileL} {
    width: 100%;

    &:nth-child(2) {
      justify-content: center;
    }
  }
`;

const ImgContainer = styled.div`
  display: flex;
  background-color: ${props => props.bg ? props.bg : 'var(--color-oxford-blue)'};
  padding: 9px;
  border-radius: 99px;
  transition: scale 100ms ease;
  cursor: pointer;

  &:hover {
    scale: 0.95;
  }
`;

const Img = styled.img`
  width: ${props => props.sizes ? props.sizes : '26px'} ;
  height: ${props => props.sizes ? props.sizes : '26px'} ;
`;

const FooterMiddle = styled.div`
  display: flex;
  justify-content: space-between;
  flex-flow: row wrap;
  gap: 20px;
  align-items: center;
  padding: 20px 0;
`;

const ListContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: baseline;
  flex-flow: row wrap;
  gap: 40px;
  padding: 20px 0;

  @media ${devices.laptop} {
    justify-content: space-around;
    gap: 20px;
    width: 100%;
  }

  @media ${devices.mobileL} {
    justify-content: start;
    flex-direction: column;
    gap: 40px;
  }
`;

const FooterCompany = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 400px;

  p {
    color: var(--color-cool-gray);
    font: normal 200 0.9em var(--font-tasa);
  }
`;

const FooterBottom = styled.div`
  padding-top: 40px;
  border-top: 1px solid var(--color-oxford-blue);
`;

const Developer = styled.p`
  &, a {
    color: white;
    font: normal 100 0.9rem var(--font-inter);
  }

  a {
    text-decoration: underline;
    font-weight: 500;
  }

  @media ${devices.mobileL} {
    &, a { 
      font-size: 0.8rem;
    }
  }
`;

const redes_sociais = ['instagram.png', 'linkedin.png', 'x.png'];

const Footer = () => {
  return (
    <FooterStyle>
      <FooterContainer>
        <FooterTop>
          <ButtonGroup>
            <Link to='/assine'>
              <Button filled='var(--color-true-blue)' fontSize='0.8em'>
                <Img sizes='16px' src={Whatsapp} />
                Atendimento via Whatsapp
              </Button>
            </Link>
            <Link to='/area-do-cliente'>
              <Button filled='var(--color-true-blue)' fontSize='0.8em'>
                Acessar Área do Cliente
              </Button>
            </Link>
          </ButtonGroup>
          <ButtonGroup>
            {redes_sociais.map(item => (
              <Link to=''>
                <ImgContainer>
                  <Img src={`./src/assets/imgs/${item}`} />
                </ImgContainer>
              </Link>
            ))}
            <ImgContainer bg='var(--color-true-blue)' onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <ArrowUp color='white' />
            </ImgContainer>
          </ButtonGroup>
        </FooterTop>
        <FooterMiddle>
          <FooterCompany>
            <Logo />
            <p>WISERFIBRE - Provedor de Internet LTDA</p>
            <p>CNPJ: 69.694.708/0001-96</p>
            <p>Rua das Aráras, nº69, Salvador, Bahia</p>
          </FooterCompany>
          <ListContainer>
            {data.map(item => (
              <FooterList title={item.title} links={item.links} />
            ))}
          </ListContainer>
        </FooterMiddle>
        <FooterBottom>
          <Developer>Desenvolvido por: <Link to='github.com/Emanuel-Reis17'>Emanuel Reis <ExternalLink size='16' /></Link></Developer>
        </FooterBottom>
      </FooterContainer>
    </FooterStyle>
  )
}

export default Footer;
