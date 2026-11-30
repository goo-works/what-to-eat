import type { ReactElement } from 'react';
import { useFloating, offset, flip, shift, autoUpdate, type Placement } from '@floating-ui/react';
import styles from './Tooltip.module.css';

type TooltipProps = {
  text: string;
  isOpen: boolean;
  placement?: Placement;
  children: ReactElement;
}

export function Tooltip({ text, isOpen, placement = 'top', children }: TooltipProps) {
  const { refs, floatingStyles } = useFloating({
    open: isOpen,
    placement,
    middleware: [offset(8), flip(), shift()],
    whileElementsMounted: autoUpdate,
  });

  return (
    <div ref={refs.setReference} className={styles.wrapper}>
      {children}
      {isOpen && (
        <div
          ref={refs.setFloating}
          style={floatingStyles}
          className={styles.tooltip}
        >
          {text}
        </div>
      )}
    </div>
  );
}