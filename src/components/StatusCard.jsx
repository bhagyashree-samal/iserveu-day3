import React from 'react';
import styled from 'styled-components';

const getColors = (type) => {
  switch (type) {
    case 'success':
      return { bg: 'rgba(16, 185, 129, 0.15)', border: 'rgba(16, 185, 129, 0.3)', text: '#34d399' };
    case 'error':
      return { bg: 'rgba(239, 68, 68, 0.15)', border: 'rgba(239, 68, 68, 0.3)', text: '#f87171' };
  }
};

const Card = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  padding: 18px 24px;
  border-radius: 12px;
  color: ${({ type }) => getColors(type).text};
  background-color: ${({ type }) => getColors(type).bg};
  border: 1px solid ${({ type }) => getColors(type).border};
  font-weight: 500;
  letter-spacing: 0.3px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);

  &:hover {
    transform: translateX(6px);
    background-color: ${({ type }) => getColors(type).border};
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }
`;

const Dot = styled.div`
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: currentColor;
  box-shadow: 0 0 12px currentColor;
  flex-shrink: 0;
`;

const StatusCard = ({ type, children }) => {
  return (
    <Card type={type}>
      <Dot />
      <span>{children}</span>
    </Card>
  );
};

export default StatusCard;
