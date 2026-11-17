import React from 'react';

export interface CursorProps {
  x: number;
  y: number;
  clicking?: boolean;
}

/**
 * Animated simulated cursor that navigates the UI and triggers click states
 */
export const Cursor: React.FC<CursorProps> = ({ x, y, clicking = false }) => {
  return (
    <div
      className="absolute pointer-events-none z-50 transition-transform duration-75"
      style={{
        transform: `translate(${x}px, ${y}px) scale(${clicking ? 0.9 : 1})`,
      }}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-md"
      >
        <path
          d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z"
          fill="#1A1A1A"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
