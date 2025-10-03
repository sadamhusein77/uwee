import { cn } from '@/utils/cn';
import style from './style.module.scss';

type TLoader = {
  background?: 'solid' | 'transparent' | 'overlay' | 'none';
  isFullScreen?: boolean;
  customSize?: string;
  className?: string;
};

export const Loader = ({
  background = 'solid',
  isFullScreen = true,
  className = ''
}: TLoader) => {
  let loaderBackgroundClass = '';
  switch (background) {
    case 'solid':
      loaderBackgroundClass = style['loader--solid'];
      break;
    case 'transparent':
      loaderBackgroundClass = style['loader--transparent'];
      break;
    case 'overlay':
      loaderBackgroundClass = style['loader--overlay'];
      break;
  }

  const loaderHeightClass = isFullScreen && style['loader--fullscreen'];

  return (
    <div
      className={cn(
        style.loader,
        loaderBackgroundClass,
        loaderHeightClass,
        className
      )}>
        Loading...
    </div>
  );
};
