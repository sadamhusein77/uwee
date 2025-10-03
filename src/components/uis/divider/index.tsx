import { cn } from '@/utils/cn';
import styles from './style.module.scss';

export const Divider: React.FC<{ className?: string }> = ({ className }) => (
    <div className={cn(styles.divider, className)}></div>
  );