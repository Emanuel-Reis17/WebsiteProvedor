import styled from "styled-components";
import { Link } from "react-router";
import { devices } from "@utils/mediaQueries";

const List = styled.ul`
    list-style: none;

    li:not(:last-child) {
        margin-bottom: 15px;
    }
`;

const ListItem = styled.div`
    display: flex;
    flex-direction: column;
    gap: 5px;
    color: white;
    font: normal 200 0.9em var(--font-tasa);
    transition: scale 100ms ease;

    &:hover {
        scale: 1.03;
    }

    span {
        display: block;
        color: var(--color-cool-gray);
        padding-left: 7px;
    }

    @media ${devices.tablet} {
        font-size: 0.8rem;
    }
`;

const Title = styled.li`
    color: var(--color-true-blue);
    font-weight: 700;
    margin-bottom: 10px;
    
    @media ${devices.tablet} {
        font-size: 0.89rem;
    }
`;

const FooterList = ({ title, links }) => {
    return (
        <List>
            <Title>{title}</Title>
            {links.map(item => (
                <li>
                    <Link to={item.link}>
                        <ListItem>
                            {item.title}
                            {item.subtitle && <span>{item.subtitle}</span>}
                        </ListItem>
                    </Link>
                </li>
            ))}
        </List>
    )
}

export default FooterList