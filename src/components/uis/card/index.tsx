import React from 'react'
import { cn } from '@/utils/cn';

import style from './style.module.scss';

interface IBaseCard extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
}

export default function BaseCard({children, className, ...rest}: IBaseCard) {
  const baseClass = cn(style.base_card, className);

  return (
    <div className={baseClass}
    {...rest}
    >
      { children }
    </div>
  )
}
