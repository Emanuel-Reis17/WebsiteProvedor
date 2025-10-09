import styled from "styled-components";
import { Outlet } from "react-router";
import Header from "@components/Header";
import Footer from "@components/Footer";

const Wrapper = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const DefaultLayout = () => {
  return (
    <Wrapper>
        <Header />
        <Outlet />
        <Footer />
    </Wrapper>
  )
}

export default DefaultLayout;
