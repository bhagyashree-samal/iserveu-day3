import React from 'react';
import styled from 'styled-components';

const StyledLink = styled.a`
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  padding: 8px 12px;
  font-weight: 500;
  font-size: 0.95rem;
  border-radius: 6px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  display: inline-block;

  &:hover {
    color: #ff4757;
    background: rgba(255, 255, 255, 0.1);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 3px;
    background-color: #ff4757;
    transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border-radius: 3px 3px 0 0;
  }
  
  &:hover::after {
    width: 80%;
  }

  @media (max-width: 600px) {
    display: none;
  }
`;

const NavLink = ({ href, children }) => {
  return <StyledLink href={href}>{children}</StyledLink>;
};

export default NavLink;
