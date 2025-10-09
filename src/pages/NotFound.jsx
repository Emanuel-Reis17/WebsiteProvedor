import styled from "styled-components";
import { Link } from "react-router";
import { Undo2 } from "lucide-react";
import Title from "@components/Title"
import Container from "@components/Container";
import Paragraph from "@components/Paragraph";
import Button from "@components/Button";

const Main = styled.main`
  display: flex;
  flex-grow: 1;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  width: 100%;
  height: 500px;
`;

const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
`;

const NotFound = () => {
  return (
    <Main>
      <Container>
        <TextContainer>
          <Title fontSize='5rem' color='var(--color-oxford-blue)'>404</Title>
          <Title fontSize='2rem' color='var(--color-oxford-blue-3)'>Página não encontrada</Title>
          <Paragraph color='var(--color-paynes-gray)'>Parece que a página que está tentando acessar não existe.</Paragraph>
          <br />
          <Link to='/'><Button size='100%' filled='var(--color-true-blue)'>Voltar <Undo2 /></Button></Link>
        </TextContainer>
      </Container>
    </Main>
  )
}

export default NotFound;
