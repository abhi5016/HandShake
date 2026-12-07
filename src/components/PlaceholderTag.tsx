import React from 'react';
import { Sparkles } from 'lucide-react';

interface PlaceholderTagProps {
  show?: boolean;
  label?: string;
}

export const PlaceholderTag: React.FC<PlaceholderTagProps> = ({
  show = false,
  label = 'Editable Template · Personalize in universeConfig.ts',
}) => {
  if (!show) return null;

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8A47F]/35 bg-[#D8A47F]/12 px-2.5 py-0.5 text-[11px] font-medium text-[#FFF5E9]/85">
      <Sparkles className="h-3 w-3 text-[#D8A47F]" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
};
