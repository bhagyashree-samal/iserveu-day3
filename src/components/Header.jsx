import React from 'react';
import styled from 'styled-components';
import NavLink from './NavLink';

const StyledHeader = styled.header`
  background: linear-gradient(135deg, var(--primary-color), var(--primary-hover));
  padding: 18px 50px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
  position: sticky;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
`;

const Logo = styled.div`
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: -0.5px;
  display: flex;
  align-items: center;
  gap: 12px;
  
  &::before {
    content: '';
    display: inline-block;
    width: 28px;
    height: 28px;
    background: linear-gradient(135deg, #fff, rgba(255, 255, 255, 0.5));
    border-radius: 8px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  }
`;

const Nav = styled.nav`
  display: flex;
  gap: 25px;
  align-items: center;
`;

const Header = () => {
  return (
    <StyledHeader>
      <Logo>iServeu</Logo>
      <Nav>
        <NavLink href="#home">Home</NavLink>
        <NavLink href="#modules">Modules</NavLink>
        <NavLink href="#profile">Profile</NavLink>
      </Nav>
    </StyledHeader>
  );
};

export default Header;
