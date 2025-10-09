import styled from "styled-components";
import { Link } from "react-router";

import { CreditCard, Headset, Check, ArrowRight, UserRound } from "lucide-react";
import Paragraph from "@components/Paragraph";
import Banner from "@components/Banner";
import Button from "@components/Button";
import Title from "@components/Title";
import Block from "@components/Block";
import Img from '/town.png';
import { devices } from "@utils/mediaQueries";

const BlocksContainer = styled.div`
  display: inline-flex;
  justify-content: center;
  align-items: baseline;
  gap: 10px;
`;

const BlockContent = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 5px;
  width: 200px;

  p {
    text-align: center;
    font-family: var(--font-tasa);
    font-weight: 500;
    font-size: 1.1em;
  }
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 25px;
`;

const ButtonGroup = styled.div`
    display: inline-flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
    margin-top: 15px;
`;

const HeroSection = () => {
    return (
        <Banner img={Img}>
            <div>
                <Title color='var(--color-true-blue)' fontSize='2.5em'>WISEFIBER</Title>
                <Title fontSize='2.5em'>Navegação lisa, zero problemas</Title>
                <Paragraph color='var(--color-paynes-gray)'>A internet fibra óptica mais <strong>leve</strong> e <strong>estável</strong> que você vai encontrar.</Paragraph>
                <ButtonGroup>
                    <Link to='/assine'>
                        <Button color='white' border='white'>Assine <ArrowRight /></Button>
                    </Link>
                    <Link to='/area-do-cliente'>
                        <Button filled='var(--color-sapphire)'>Área do Cliente <UserRound /></Button>
                    </Link>
                </ButtonGroup>
            </div>
            <Block>
                <Content>
                    <Title color='var(--color-yale-blue)' align='center'>Benefícios Exclusivos</Title>
                    <BlocksContainer>
                        <BlockContent>
                            <Check size='48' color='var(--color-sapphire)' />
                            <p>Instalação <strong>gratuita</strong></p>
                        </BlockContent>
                        <BlockContent>
                            <CreditCard size='48' color='var(--color-sapphire)' />
                            <p>Desconto de <strong>R$20</strong> no cartão</p>
                        </BlockContent>
                        <BlockContent>
                            <Headset size='48' color='var(--color-sapphire)' />
                            <p>Suporte <strong>24h</strong></p>
                        </BlockContent>
                    </BlocksContainer>
                    <Link to='/assine'>
                        <Button filled='var(--color-true-blue)' size='100%'>Escolha seu plano <ArrowRight /></Button>
                    </Link>
                </Content>
            </Block>
        </Banner>
    )
}

export default HeroSection