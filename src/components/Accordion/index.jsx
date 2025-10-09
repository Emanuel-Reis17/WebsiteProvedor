import { useState } from "react";
import styled from "styled-components";
import { Plus, Minus } from "lucide-react";
import Title from "@components/Title";
import Paragraph from "@components/Paragraph";

const AccordionStyle = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 10px;
    background-color: var(--color-oxford-blue-3);
    width: 100%;
    padding: 20px;
    border-radius: 15px;
    cursor: pointer;
    overflow: hidden;

    & > div {
        display: inline-flex;
        justify-content: space-between;
        align-items: center;
    }
`;

const Icon = styled.span`
    display: flex;
    background-color: var(--color-oxford-blue-2);
    width: fit-content;
    padding: 10px;
    border-radius: 99px;
`;

const Accordion = ({ title, paragraph }) => {

    const [isActive, setIsActive] = useState(false);

    return (
        <AccordionStyle onClick={() => setIsActive(!isActive)}>
            <div>
                <Title fontSize='1.5em'>{title}</Title>
                <Icon>
                    {isActive ? <Minus size='32' color='white'/> : <Plus size='32' color='white'/>}
                </Icon>
            </div>
            <Paragraph color='var(--color-cool-gray)' align='left !important'>{isActive && paragraph}</Paragraph>
        </AccordionStyle>
    )
}

export default Accordion;
