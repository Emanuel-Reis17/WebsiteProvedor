import styled from "styled-components";
import { useState } from "react";

import Container from "@components/Container";
import Accordion from "@components/Accordion";
import Title from "@components/Title";
import Paragraph from "@components/Paragraph";
import Button from "@components/Button";

import faq from "@assets/data/faq.json";
import { devices } from "@utils/mediaQueries";

const FaqSectionStyle = styled.section`
    background-color: var(--color-oxford-blue);
`;

const Content = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
    padding: 40px;

    & > div {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    @media ${devices.mobileL} {
        padding: 40px 0;

        p {
            text-align: center;
        }
    }
`;

const AccordionContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-width: 700px;
`;

const TagsContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    flex-flow: row wrap;
    margin-top: 15px;
`;

const FaqSection = () => {

    const [currentTag, setCurrentTag] = useState('Residencial');

    return (
        <FaqSectionStyle>
            <Container>
                <Content>
                    <div>
                        <Title align='center' color='white'>Tire as suas dúvidas aqui!</Title>
                        <Paragraph color='var(--color-slate-gray)'>Organizamos todas as principais respostas para sanar todas as suas dúvidas de forma rápida e precisa.</Paragraph>
                        <TagsContainer>
                            {Object.keys(faq).map(item => {
                                return (
                                    <Button
                                        key={item}
                                        onClick={() => setCurrentTag(item)}
                                        filled={currentTag === item ? 'var(--color-true-blue)' : 'var(--color-yale-blue)'}
                                        fontSize='0.85rem'
                                    >
                                        {item}
                                    </Button>
                                )
                            })}
                        </TagsContainer>
                    </div>
                    <AccordionContainer>
                        {faq[currentTag].map(item => (
                            <Accordion key={item.id} title={item.pergunta} paragraph={item.resposta} />
                        ))}
                    </AccordionContainer>
                </Content>
            </Container>
        </FaqSectionStyle>
    )
}

export default FaqSection;
