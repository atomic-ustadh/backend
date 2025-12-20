import React from 'react';
import { useTranslation } from '@/hooks';

interface RTLWrapperProps {
  children: React.ReactNode;
  className?: string;
}

const RTLWrapper: React.FC<RTLWrapperProps> = ({
  children,
  className = '',
}) => {
  const { language } = useTranslation();

  const isRTL = language === 'ar';

  return (
    <div
      className={`${className} ${isRTL ? 'rtl' : 'ltr'}`}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {children}
    </div>
  );
};

export default RTLWrapper;
