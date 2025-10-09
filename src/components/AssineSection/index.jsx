import styled from "styled-components";

import Paragraph from "@components/Paragraph";
import Title from "@components/Title";
import Container from "@components/Container";

import Whatsapp from "@assets/imgs/whatsapp.png";
import { Monitor, PhoneCall } from "lucide-react";
import { Link } from "react-router";
import { devices } from "@utils/mediaQueries";

const BlocksContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-flow: row wrap;
  gap: 30px;
  width: 100%;
  padding: 40px 0;
`;

const AssineBlock = styled.div`
    display: flex;
    flex-direction: column;
    gap: 20px;
    background-color: ${props => props.bg ? props.bg : 'white'};
    width: calc(100% / 3 - 20px);
    height: 140px;
    padding: 20px;
    border: 1px solid ${props => props.border ? props.border : 'transparent'};
    border-radius: 17px;

    & > div {
        display: inline-flex;
        align-items: center;
        flex-direction: row;
        gap: 10px;
    }

    @media ${devices.tablet} {
        width: 80%;
        height: auto;
    }

    @media ${devices.mobileL} {
        width: 100%;
    }
`;

const Img = styled.img`
    width: 24px;
`;

const AssineIcon = styled.span`
    display: flex;
    background-color: ${props => props.bg ? props.bg : 'white'};
    padding: 7px;
    border-radius: 9px;
`;

const AssineSection = () => {
    return (
        <Container>
            <Title color='var(--color-yale-blue)' fontSize='1.7em' align='center'>Assine em qualquer lugar, em qualquer forma</Title>
            <BlocksContainer>
                <AssineBlock bg='var(--color-yale-blue)'>
                    <div>
                        <AssineIcon><Img src={Whatsapp} /></AssineIcon>
                        <div>
                            <Title fontSize='1.1rem'>Whatsapp</Title>
                            <Paragraph fontSize='0.9em' color='var(--color-cool-gray)'>Converse com a gente em qualquer dia e horário.</Paragraph>
                        </div>
                    </div>
                    <Link to='/assine'><Paragraph color='white'>Iniciar conversa</Paragraph></Link>
                </AssineBlock>
                <AssineBlock border='var(--color-black)'>
                    <div>
                        <AssineIcon bg='var(--color-true-blue)'>
                            <Monitor color='white' />
                        </AssineIcon>
                        <div>
                            <Title fontSize='1.1rem' color='var(--color-sapphire)'>Site</Title>
                            <Paragraph fontSize='0.9em' color='var(--color-cool-gray)'>Escolha o plano, assine e agende a instalação.</Paragraph>
                        </div>
                    </div>
                    <Link to='/assine'><Paragraph color='var(--color-sapphire)'>Consultar disponibilidade</Paragraph></Link>
                </AssineBlock>
                <AssineBlock border='var(--color-black)'>
                    <div>
                        <AssineIcon bg='var(--color-true-blue)'>
                            <PhoneCall color='white' />
                        </AssineIcon>
                        <div>
                            <Title fontSize='1.1rem' color='var(--color-sapphire)'>Telefone</Title>
                            <Paragraph fontSize='0.9em' color='var(--color-cool-gray)'>Dias úteis: 8h a 18h. Fins de semana e feriados: 8h a 12h30.</Paragraph>
                        </div>
                    </div>
                    <Link to='tel:71988888888'><Paragraph color='var(--color-sapphire)'>Ligue agora</Paragraph></Link>
                </AssineBlock>
            </BlocksContainer>
        </Container>
    )
}

export default AssineSection;
