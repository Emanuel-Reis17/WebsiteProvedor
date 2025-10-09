import styled from "styled-components";

import Container from "@components/Container";
import Title from "@components/Title";
import Card from "@components/Card";

import planos from "@assets/data/planos.json";
import { devices } from "@utils/mediaQueries";

const Content = styled.div`
    display: flex;
    flex-direction: column;
    gap: 40px;
    width: 100%;
    padding: 40px 0;
`;

const BlocksContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: ${ props => props.align ? props.align : 'last baseline' };
  flex-flow: row wrap;
  gap: 30px;
  width: 100%;

    /* @media ${devices.laptop} {
        gap: 10px;
    } */
`;

const PlanosSection = () => {
    return (
        <Container>
            <Content>
                <Title color='var(--color-yale-blue)' fontSize='2.7em' align='center'>3 planos, do mais compacto <br />ao mais completo</Title>
                <BlocksContainer>
                    {planos[0].planos.map(item => (
                        <Card {...item} />
                    ))}
                </BlocksContainer>
            </Content>
        </Container>
    )
}

export default PlanosSection;
