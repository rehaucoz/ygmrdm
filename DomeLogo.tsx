import React from 'react';

export const DomeLogo = ({ className = "h-8" }: { className?: string }) => {
  return (
    <svg viewBox="0 0 200 60" className={className} fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      {/* D: Geometric shape, vertical line + curve */}
      <path d="M 20,10 L 20,50" />
      <path d="M 20,10 C 50,10 50,50 20,50" />
      
      {/* O: Circle */}
      <circle cx="80" cy="30" r="20" />
      
      {/* M: Three Vertical Lines ||| */}
      <path d="M 120,10 L 120,50" />
      <path d="M 135,10 L 135,50" />
      <path d="M 150,10 L 150,50" />
      
      {/* E: Three Horizontal Lines = */}
      <path d="M 170,15 L 200,15" />
      <path d="M 170,30 L 200,30" />
      <path d="M 170,45 L 200,45" />
    </svg>
  );
};