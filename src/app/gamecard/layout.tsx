import { ReactNode } from 'react';

export default function GameLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F4FAFC]">
      {children}
    </div>
  );
}
