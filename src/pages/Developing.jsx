import styled from "styled-components";
import { Link } from "react-router";

import webDeveloping from "@assets/imgs/web-developing.png";
import Container from "@components/Container";
import Paragraph from "@components/Paragraph";
import Button from "@components/Button";
import Title from "@components/Title";
import { Undo2 } from "lucide-react";

const Main = styled.main`
  display: flex;
  flex-grow: 1;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  width: 100%;
  height: 700px;
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
`;

const Developing = () => {
    return (
        <Main>
            <Container>
                <TextContainer>
                    <img src={webDeveloping} alt='Imagem ilustrativa de desenvolvimento de website.' width='300px' />
                    <Title fontSize='2rem' color='var(--color-oxford-blue-3)'>Página em desenvolvimento</Title>
                    <Paragraph color='var(--color-paynes-gray)'>Parece que a página que está tentando acessar ainda não está pronta.</Paragraph>
                    <br />
                    <Link to='/'><Button size='100%' filled='var(--color-true-blue)'>Voltar <Undo2 /></Button></Link>
                </TextContainer>
            </Container>
        </Main>
    )
}

export default Developing;
