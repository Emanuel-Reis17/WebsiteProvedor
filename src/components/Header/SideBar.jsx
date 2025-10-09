import { useEffect } from "react";
import { Link } from "react-router";
import styled from "styled-components";

import { Wrench, LockOpen, UserRound, CircleQuestionMark, Barcode, Handshake } from "lucide-react";
import { devices } from "@utils/mediaQueries";
import Paragraph from "@components/Paragraph";
import QuickAccess from "./QuickAccess";
import Block from "@components/Block";
import Title from "@components/Title";
import ListItem from "./ListItem";
import List from "./List";

const Overlay = styled.section`
    backdrop-filter: blur(5px);
    background-color: #00000052;
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100dvh;
    z-index: 998;
    opacity: ${props => props.$visible ? '1' : '0'};
    visibility: ${props => props.$visible ? 'visible' : 'hidden'};
    transition: all 300ms ease;
    `;

const SideBarStyle = styled.div`
    position: fixed;
    top: 64px;
    right: ${props => props.$visible ? '0' : '-400px'};
    background-color: white;
    display: flex;
    flex-direction: column;
    gap: 20px;
    width: 400px;
    height: 100%;
    padding: 24px;
    padding-bottom: 70px;
    transition: right 300ms ease;
    overflow: auto;

    @media ${devices.mobileL} {
        width: 100%;
    }
`;

const QuickAccessContainer = styled.div`
    display: flex;
    justify-content: space-between;
    flex-flow: row wrap;
    width: 100%;

    @media ${devices.tablet} {
        gap: 10px;
    }
`;

const ListOption = styled.li`
    a {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        width: 100%;
    }
`;

const SideBar = ({ active, onClose }) => {

    useEffect(() => {
        document.body.style.overflow = active ? 'hidden' : 'auto';
    }, [active]);

    return (
        <Overlay $visible={active} onClick={onClose}>
            <SideBarStyle $visible={active}>
                <QuickAccessContainer onClick={() => onClose()}>
                    <QuickAccess 
                        link='/ajuda/segunda-via'
                        icon={<Barcode size='18' color='var(--color-sapphire)' />}
                        onClick={() => onClose()}
                    >
                        2º via de conta
                    </QuickAccess>
                    <QuickAccess 
                        link='/ajuda/negociar-dividas'
                        icon={<Handshake size='18' color='var(--color-sapphire)' />}
                        onClick={() => onClose()}
                    >
                        Negociar dívidas
                    </QuickAccess>
                    <QuickAccess 
                        link='/ajuda'
                        icon={<CircleQuestionMark size='18' color='var(--color-sapphire)' />}
                        onClick={() => onClose()}
                    >
                        Preciso de ajuda
                    </QuickAccess>
                </QuickAccessContainer>
                <Block border='var(--color-yale-blue)'>
                    <Title color='var(--color-black)' fontSize='1.5rem'>Acesso rápido</Title>
                    <List>
                        <ListOption>
                            <Link to='/ajuda/suporte-tecnico'>
                                <Wrench size='28' strokeWidth='1.25px' color='var(--color-sapphire)' />
                                <Paragraph color='var(--color-sapphire)'>Suporte técnico</Paragraph>
                            </Link>
                        </ListOption>
                        <ListOption>
                            <Link to='/ajuda/desbloqueio'>
                                <LockOpen size='28' strokeWidth='1.25px' color='var(--color-sapphire)' />
                                <Paragraph color='var(--color-sapphire)'>Desbloqueio de conta</Paragraph>
                            </Link>
                        </ListOption>
                        <ListOption>
                            <Link to='area-do-cliente'>
                                <UserRound size='28' strokeWidth='1.25px' color='var(--color-sapphire)' />
                                <Paragraph color='var(--color-sapphire)'>Área do cliente</Paragraph>
                            </Link>
                        </ListOption>
                    </List>
                </Block>
                <Block border='var(--color-yale-blue)' onClick={e => e.stopPropagation()}>
                    <Title color='var(--color-black)' fontSize='1.5rem'>Canais de atendimento</Title>
                    <List>
                        <ListItem title='Whatsapp' number='(71) 98989-8989' />
                        <ListItem title='Atendimento' number='(71) 98888-8888' />
                        <ListItem title='Assinar' number='(71) 97777-7777' />
                    </List>
                </Block>
            </SideBarStyle>
        </Overlay>
    )
}

export default SideBar;
