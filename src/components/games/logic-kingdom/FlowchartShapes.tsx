import React from 'react';

export type ShapeType = 'terminal' | 'io' | 'process' | 'decision' | 'connector' | 'arrow';

interface ShapeProps {
  label: string;
  subLabel?: string;
  isSelected?: boolean;
  isCorrect?: boolean;
  isError?: boolean;
  onClick?: () => void;
  className?: string;
  width?: number;
  height?: number;
}

export const TerminalNode: React.FC<ShapeProps> = ({
  label,
  subLabel,
  isSelected,
  isCorrect,
  isError,
  onClick,
  className = '',
  width = 160,
  height = 54,
}) => {
  const strokeColor = isError
    ? '#EF4444'
    : isCorrect
    ? '#10B981'
    : isSelected
    ? '#059669'
    : '#047857';

  const fillColor = isError
    ? '#FEF2F2'
    : isCorrect
    ? '#ECFDF5'
    : isSelected
    ? '#E6F4EA'
    : '#F0FDF4';

  return (
    <div
      onClick={onClick}
      className={`inline-flex flex-col items-center justify-center transition-all select-none ${
        onClick ? 'cursor-pointer hover:scale-105 active:scale-95' : ''
      } ${className}`}
      style={{ width, height }}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="drop-shadow-sm">
        <rect
          x="3"
          y="3"
          width={width - 6}
          height={height - 6}
          rx={(height - 6) / 2}
          ry={(height - 6) / 2}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="2.5"
          className="transition-colors duration-200"
        />
        <text
          x={width / 2}
          y={subLabel ? height / 2 - 3 : height / 2 + 5}
          textAnchor="middle"
          fill="#064E3B"
          fontSize="13"
          fontWeight="bold"
          fontFamily="system-ui, sans-serif"
        >
          {label}
        </text>
        {subLabel && (
          <text
            x={width / 2}
            y={height / 2 + 13}
            textAnchor="middle"
            fill="#059669"
            fontSize="10"
            fontFamily="system-ui, sans-serif"
          >
            {subLabel}
          </text>
        )}
      </svg>
    </div>
  );
};

export const InputOutputNode: React.FC<ShapeProps> = ({
  label,
  subLabel,
  isSelected,
  isCorrect,
  isError,
  onClick,
  className = '',
  width = 170,
  height = 54,
}) => {
  const strokeColor = isError
    ? '#EF4444'
    : isCorrect
    ? '#10B981'
    : isSelected
    ? '#0284C7'
    : '#0369A1';

  const fillColor = isError
    ? '#FEF2F2'
    : isCorrect
    ? '#ECFDF5'
    : isSelected
    ? '#E0F2FE'
    : '#F0F9FF';

  const slant = 18;
  const points = `${slant},3 ${width - 3},3 ${width - slant - 3},${height - 3} 3,${height - 3}`;

  return (
    <div
      onClick={onClick}
      className={`inline-flex flex-col items-center justify-center transition-all select-none ${
        onClick ? 'cursor-pointer hover:scale-105 active:scale-95' : ''
      } ${className}`}
      style={{ width, height }}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="drop-shadow-sm">
        <polygon
          points={points}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinejoin="round"
          className="transition-colors duration-200"
        />
        <text
          x={width / 2}
          y={subLabel ? height / 2 - 3 : height / 2 + 5}
          textAnchor="middle"
          fill="#0C4A6E"
          fontSize="13"
          fontWeight="bold"
          fontFamily="system-ui, sans-serif"
        >
          {label}
        </text>
        {subLabel && (
          <text
            x={width / 2}
            y={height / 2 + 13}
            textAnchor="middle"
            fill="#0284C7"
            fontSize="10"
            fontFamily="system-ui, sans-serif"
          >
            {subLabel}
          </text>
        )}
      </svg>
    </div>
  );
};

export const ProcessNode: React.FC<ShapeProps> = ({
  label,
  subLabel,
  isSelected,
  isCorrect,
  isError,
  onClick,
  className = '',
  width = 170,
  height = 54,
}) => {
  const strokeColor = isError
    ? '#EF4444'
    : isCorrect
    ? '#10B981'
    : isSelected
    ? '#D97706'
    : '#B45309';

  const fillColor = isError
    ? '#FEF2F2'
    : isCorrect
    ? '#ECFDF5'
    : isSelected
    ? '#FEF3C7'
    : '#FFFBEB';

  return (
    <div
      onClick={onClick}
      className={`inline-flex flex-col items-center justify-center transition-all select-none ${
        onClick ? 'cursor-pointer hover:scale-105 active:scale-95' : ''
      } ${className}`}
      style={{ width, height }}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="drop-shadow-sm">
        <rect
          x="3"
          y="3"
          width={width - 6}
          height={height - 6}
          rx="6"
          ry="6"
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="2.5"
          className="transition-colors duration-200"
        />
        <text
          x={width / 2}
          y={subLabel ? height / 2 - 3 : height / 2 + 5}
          textAnchor="middle"
          fill="#78350F"
          fontSize="13"
          fontWeight="bold"
          fontFamily="system-ui, sans-serif"
        >
          {label}
        </text>
        {subLabel && (
          <text
            x={width / 2}
            y={height / 2 + 13}
            textAnchor="middle"
            fill="#B45309"
            fontSize="10"
            fontFamily="system-ui, sans-serif"
          >
            {subLabel}
          </text>
        )}
      </svg>
    </div>
  );
};

export const DecisionNode: React.FC<ShapeProps> = ({
  label,
  subLabel,
  isSelected,
  isCorrect,
  isError,
  onClick,
  className = '',
  width = 170,
  height = 68,
}) => {
  const strokeColor = isError
    ? '#EF4444'
    : isCorrect
    ? '#10B981'
    : isSelected
    ? '#7C3AED'
    : '#6D28D9';

  const fillColor = isError
    ? '#FEF2F2'
    : isCorrect
    ? '#ECFDF5'
    : isSelected
    ? '#EDE9FE'
    : '#F5F3FF';

  const points = `${width / 2},3 ${width - 3},${height / 2} ${width / 2},${height - 3} 3,${height / 2}`;

  return (
    <div
      onClick={onClick}
      className={`inline-flex flex-col items-center justify-center transition-all select-none ${
        onClick ? 'cursor-pointer hover:scale-105 active:scale-95' : ''
      } ${className}`}
      style={{ width, height }}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="drop-shadow-sm">
        <polygon
          points={points}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinejoin="round"
          className="transition-colors duration-200"
        />
        <text
          x={width / 2}
          y={subLabel ? height / 2 - 3 : height / 2 + 4}
          textAnchor="middle"
          fill="#4C1D95"
          fontSize="12"
          fontWeight="bold"
          fontFamily="system-ui, sans-serif"
        >
          {label}
        </text>
        {subLabel && (
          <text
            x={width / 2}
            y={height / 2 + 13}
            textAnchor="middle"
            fill="#7C3AED"
            fontSize="10"
            fontFamily="system-ui, sans-serif"
          >
            {subLabel}
          </text>
        )}
      </svg>
    </div>
  );
};

export const ConnectorNode: React.FC<ShapeProps> = ({
  label,
  isSelected,
  isCorrect,
  isError,
  onClick,
  className = '',
  width = 46,
  height = 46,
}) => {
  const strokeColor = isError
    ? '#EF4444'
    : isCorrect
    ? '#10B981'
    : isSelected
    ? '#059669'
    : '#334155';

  const fillColor = isError
    ? '#FEF2F2'
    : isCorrect
    ? '#ECFDF5'
    : isSelected
    ? '#E2E8F0'
    : '#F8FAFC';

  return (
    <div
      onClick={onClick}
      className={`inline-flex items-center justify-center transition-all select-none ${
        onClick ? 'cursor-pointer hover:scale-105 active:scale-95' : ''
      } ${className}`}
      style={{ width, height }}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="drop-shadow-sm">
        <circle
          cx={width / 2}
          cy={height / 2}
          r={width / 2 - 3}
          fill={fillColor}
          stroke={strokeColor}
          strokeWidth="2.5"
          className="transition-colors duration-200"
        />
        <text
          x={width / 2}
          y={height / 2 + 5}
          textAnchor="middle"
          fill="#1E293B"
          fontSize="13"
          fontWeight="bold"
          fontFamily="system-ui, sans-serif"
        >
          {label}
        </text>
      </svg>
    </div>
  );
};

export const FlowArrow: React.FC<{
  direction?: 'down' | 'right' | 'left';
  length?: number;
  label?: string;
  className?: string;
}> = ({ direction = 'down', length = 32, label, className = '' }) => {
  const isVertical = direction === 'down';
  const width = isVertical ? 36 : length;
  const height = isVertical ? length : 36;

  return (
    <div className={`flex flex-col items-center justify-center select-none ${className}`}>
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <marker
            id="flow-arrowhead"
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <polygon points="0 0, 6 3, 0 6" fill="#047857" />
          </marker>
        </defs>
        {isVertical ? (
          <>
            <line
              x1={width / 2}
              y1="0"
              x2={width / 2}
              y2={height - 2}
              stroke="#047857"
              strokeWidth="2.5"
              markerEnd="url(#flow-arrowhead)"
            />
            {label && (
              <text
                x={width / 2 + 6}
                y={height / 2 + 4}
                fill="#065F46"
                fontSize="11"
                fontWeight="bold"
              >
                {label}
              </text>
            )}
          </>
        ) : (
          <>
            <line
              x1="0"
              y1={height / 2}
              x2={width - 2}
              y2={height / 2}
              stroke="#047857"
              strokeWidth="2.5"
              markerEnd="url(#flow-arrowhead)"
            />
            {label && (
              <text
                x={width / 2}
                y={height / 2 - 5}
                textAnchor="middle"
                fill="#065F46"
                fontSize="11"
                fontWeight="bold"
              >
                {label}
              </text>
            )}
          </>
        )}
      </svg>
    </div>
  );
};
