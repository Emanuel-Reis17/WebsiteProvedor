import styled from "styled-components";
import HeroSection from "@components/HeroSection";
import PlanosSection from "@components/PlanosSection";
import MotivosSection from "@components/MotivosSection";
import AssineSection from "@components/AssineSection";
import FaqSection from "@components/FaqSection";

const Main = styled.main`
  width: 100%;
`;

const Home = () => {
  return (
    <Main>
      <HeroSection />
      <PlanosSection />
      <AssineSection />
      <MotivosSection />
      <FaqSection />
    </Main>
  )
}

export default Home;
