import styled from "styled-components";
import { Headset, X } from "lucide-react";

import Button from "@components/Button";
import Block from "@components/Block";
import Title from "@components/Title";
import ListItem from "./ListItem";

const ModalStyle = styled.div`
    position: absolute;
    top: 60px;
    left: 0;
    width: 300px;
    display: ${ prop => prop.$isOpen ? 'block' : 'none' };
`;

const ModalContent = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

const IconClose = styled.span`
    position: absolute;
    top: -15px;
    right: -20px;
`;

const Modal = ({ isOpen, onClose }) => {

    return (
        <ModalStyle $isOpen={isOpen}>
            <Block shadow="true">
                <ModalContent>
                    <IconClose>
                        <Button><X color='var(--color-paynes-gray)' onClick={onClose} /></Button>
                    </IconClose>
                    <div>
                        <Headset color='var(--color-oxford-blue)' />
                        <Title color='var(--color-yale-blue)' fontSize='1.4rem'>Fale com a gente</Title>
                    </div>
                    <ul>
                        <ListItem title='Whatsapp' number='(71) 98989-8989' />
                        <ListItem title='Atendimento' number='(71) 98888-8888' />
                        <ListItem title='Assinar' number='(71) 97777-7777' />
                    </ul>
                </ModalContent>
            </Block>
        </ModalStyle>
    )
}

export default Modal;
