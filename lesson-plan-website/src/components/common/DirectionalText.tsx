import React from 'react';
import { useTranslation } from '@/hooks';

interface DirectionalTextProps {
  children: React.ReactNode;
  className?: string;
  align?: 'start' | 'center' | 'end' | 'justify';
}

const DirectionalText: React.FC<DirectionalTextProps> = ({
  children,
  className = '',
  align = 'start',
}) => {
  const { language } = useTranslation();

  const isRTL = language === 'ar';

  const getTextAlignClass = () => {
    if (align === 'center') return 'text-center';
    if (align === 'end') return isRTL ? 'text-right' : 'text-left';
    if (align === 'justify') return 'text-justify';
    return isRTL ? 'text-right' : 'text-left';
  };

  return (
    <span
      className={`${className} ${getTextAlignClass()}`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {children}
    </span>
  );
};

export default DirectionalText;
