import React from 'react';
import styled from 'styled-components';

const StyledFooter = styled.footer`
  background: linear-gradient(to right, rgba(99, 102, 241, 0.05), rgba(99, 102, 241, 0.1), rgba(99, 102, 241, 0.05));
  border-top: 1px solid var(--border-color);
  padding: 35px;
  text-align: center;
  color: var(--text-muted);
  font-size: 0.95rem;
  margin-top: auto;
  backdrop-filter: blur(5px);
`;

const Footer = () => {
  return (
    <StyledFooter>
      <p>&copy; 2026 iServeu . Designed by Bhagyashree.</p>
    </StyledFooter>
  );
};

export default Footer;
