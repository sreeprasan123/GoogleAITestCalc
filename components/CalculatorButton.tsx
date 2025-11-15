
import React from 'react';

interface CalculatorButtonProps {
  label: string;
  onClick: () => void;
  className?: string;
}

const CalculatorButton: React.FC<CalculatorButtonProps> = ({ label, onClick, className = '' }) => {
  const baseClasses = 'text-3xl font-light rounded-full focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors duration-200';
  const sizeClasses = 'w-full h-20';
  const colorClasses = className ? className : 'bg-gray-700 text-white hover:bg-gray-600';

