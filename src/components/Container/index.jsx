import styled from "styled-components";

const ContainerStyle = styled.div`
    max-width: 1440px;
    margin: auto;
    padding-inline: 20px;
`;

const Container = ({ children }) => {
    return (
        <ContainerStyle>
            { children }
        </ContainerStyle>
    )
}

export default Container;
