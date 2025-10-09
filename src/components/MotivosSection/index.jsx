import styled from "styled-components";

import Container from "@components/Container";
import Paragraph from "@components/Paragraph";
import Title from "@components/Title";
import Block from "@components/Block";

import JoyStick from "@assets/imgs/joystick.png";
import Foguete from "@assets/imgs/foguete.png";
import WIFI from "@assets/imgs/wifi.png";
import { devices } from "@utils/mediaQueries";

const Content = styled.div`
    display: flex;
    flex-direction: column;
    gap: 40px;
    width: 100%;
    padding: 40px 0;
    
    @media ${devices.laptop} {
        align-items: center;
    }

    @media ${devices.tablet} {
        & > h1 {
            text-align: center;
        }
    }
`;

const BlocksContainer = styled.div`
    display: flex;
    justify-content: center;
    flex-flow: row wrap;
    gap: 30px;
    width: 100%;
    padding: 40px 0;
    
    @media ${devices.laptop} {
        align-items: center;
        gap: 50px;
    }
`;

const BlockContent = styled.div`
    position: relative;
    width: 400px;

    @media ${devices.mobileL} {
        width: 100%;
    }
`;

const Img = styled.img`
    position: absolute;
    top: -90px;
    right: -50px;
    width: 120px;

    @media ${devices.mobileL} {
        width: 90px;
        top: -60px;
        right: -30px;
    }
`;

const TextContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
`;

const MotivosSection = () => {
    return (
        <Container>
            <Content>
                <Title fontSize='3.5rem' color='var(--color-yale-blue)'>Por que você amar ser WISE?</Title>
                <BlocksContainer>
                    <Block border='var(--color-yale-blue)'>
                        <BlockContent>
                            <Img src={JoyStick} />
                            <TextContainer>
                                <Title fontSize='1.7rem' color='var(--color-true-blue)'>Curta games sem lag</Title>
                                <Paragraph color='var(--color-cool-gray)'>Perder pra boot por causa da internet? Esquece. A WISE é inimiga do ping.</Paragraph>
                            </TextContainer>
                        </BlockContent>
                    </Block>
                    <Block border='var(--color-yale-blue)'>
                        <BlockContent>
                            <Img src={Foguete} />
                            <TextContainer>
                                <Title fontSize='1.7rem' color='var(--color-true-blue)'>Uuuultra velocidade</Title>
                                <Paragraph color='var(--color-cool-gray)'>Chega de internet que só trava. Com a WISE, você tem estabilidade para jogar, estudar e trabalhar.</Paragraph>
                            </TextContainer>
                        </BlockContent>
                    </Block>
                    <Block border='var(--color-yale-blue)'>
                        <BlockContent>
                            <Img src={WIFI} />
                            <TextContainer>
                                <Title fontSize='1.7rem' color='var(--color-true-blue)'>Sua internet vai longe</Title>
                                <Paragraph color='var(--color-cool-gray)'>Com a WISE, você planos de até 1 giga com ponto extra de WIFI 6.</Paragraph>
                            </TextContainer>
                        </BlockContent>
                    </Block>
                </BlocksContainer>
            </Content>
        </Container>
    )
}

export default MotivosSection;
