import React from 'react';

interface ComingSoonProps {
  title: string;
}

const ComingSoon: React.FC<ComingSoonProps> = ({ title }) => {
  return (
    <div className="flex flex-col items-center justify-center h-64 bg-white rounded-lg shadow-sm">
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">{title}</h2>
      <p className="text-gray-500">This page is under development. Coming soon!</p>
    </div>
  );
};

export default ComingSoon;
