import styled from "styled-components";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import Paragraph from "@components/Paragraph";
import Button from "@components/Button";
import Block from "@components/Block";
import Title from "@components/Title";

import SupportIcon from "@assets/svgs/support_agent.svg";
import MobileIcon from "@assets/svgs/mobile.svg";
import RouterIcon from "@assets/svgs/router.svg";
import BoltIcon from "@assets/svgs/bolt.svg";
import WifiIcon from "@assets/svgs/wifi.svg";
import WifiPlusIcon from "@assets/svgs/wifi_plus.svg";
import { devices } from "@utils/mediaQueries";

const icons = {
    Bolt: BoltIcon,
    Mobile: MobileIcon,
    Router: RouterIcon,
    Support: SupportIcon,
    Wifi: WifiIcon,
    WifiPlus: WifiPlusIcon
}

const CardStyle = styled.div`
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 30px;
    width: 270px;
    padding: 20px 0;

    @media ${devices.mobileL} {
        & > div:nth-child(2) > h1 {
            font-size: 2.5rem;
        }
    }
`;

const Img = styled.img`
    position: absolute;
    top: -79px;
    right: -49px;
    width: 145px;
    rotate: 20deg;

    @media ${devices.mobileL} {
        display: none;
    }
`;

const List = styled.ul`
    list-style: none;
    display: flex;
    flex-direction: column;
    padding: 10px;
    border-radius: 13px;
`;

const ListItem = styled.li`
    display: inline-flex;
    justify-content: start;
    align-items: center;
    gap: 10px;
    color: var(--color-black);

    &:not(:last-child) {
        margin-bottom: 9px;
        padding-bottom: 9px;
        border-bottom: 1px solid var(--color-paynes-gray);
    }
`;

const Card = ({ tipo, img, beneficios, megas, preco }) => {
    return (
        <Block border='var(--color-paynes-gray)' rounded='20px' >
            <CardStyle>
                <Img src={img} alt="Image illustration" />
                <div>
                    <Paragraph color='var(--color-true-blue)'>{tipo}</Paragraph>
                    <Title fontSize='2.7em' color='var(--color-black)' >{megas}</Title>
                </div>
                <List>
                    {beneficios.map(({ nome, icon }) => {
                        const Icon = icons[icon];
                        return (
                            <ListItem><img src={Icon} /> {nome}</ListItem>
                        )
                    })}
                </List>
                <div>
                    <Title color='var(--color-black)' fontSize='1.4em'>R${preco.toLocaleString("pt-br", { minimumFractionDigits: 2 })}/mês</Title>
                    <Paragraph color='var(--color-paynes-gray)' fontSize='0.9em'>Ou R${(preco - 20).toLocaleString("pt-br", { minimumFractionDigits: 2 })} no cartão de crédito</Paragraph>
                </div>
                <Link to='/assine'>
                    <Button filled='var(--color-true-blue)' size='100%'>Assine <ArrowRight /></Button>
                </Link>
            </CardStyle>
        </Block>
    )
}

export default Card;
