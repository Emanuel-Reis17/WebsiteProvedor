import styled from "styled-components";
import { Link } from "react-router";
import { useState } from "react";

import Button from "@components/Button";
import Logo from "@components/Logo";
import SideBar from "./SideBar";
import Modal from "./Modal";

import { Menu, PhoneCall, ArrowRight, X } from "lucide-react";
import { devices } from "../../utils/mediaQueries";

const HeaderStyle = styled.header`
  position: sticky;
  top: 0;
  background-color: var(--color-true-blue);
  width: 100%;
  z-index: 999;
`;

const NavBar = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1440px;
  padding-inline: 20px;
  margin: 0 auto;
  padding-block: 10px;
`;

const NavMenu = styled.ul`
  list-style: none;
  display: inline-flex;
  align-items: center;
  gap: 20px;

  li:nth-child(2) {
    position: relative;
  }

  @media ${devices.tablet} {
    li:not(:last-child) {
      display: none;
    }
  }
`;

const Header = () => {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSideBarOpen, setIsSideBarOpen] = useState(false);

  return (
    <>
      <HeaderStyle>
        <NavBar>
          <Link to='/'>
            <Logo />
          </Link>
          <NavMenu>
            <li>
              <Link to='/assine'>
                <Button filled='white' color='var(--color-sapphire)' fontSize='1.2em'>Assine <ArrowRight /></Button>
              </Link>
            </li>
            <li>
              <Button onClick={() => setIsModalOpen(true)}><PhoneCall /> Suporte</Button>
              <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            </li>
            <li>
              <Button onClick={() => setIsSideBarOpen(prev => !prev)}>
                {!isSideBarOpen ? <Menu color='white' /> : <X color='white' />}
                Ajuda
              </Button>
            </li>
          </NavMenu>
        </NavBar>
      </HeaderStyle>
      <SideBar active={isSideBarOpen} onClose={() => setIsSideBarOpen(prev => !prev)} />
    </>
  )
}

export default Header;
