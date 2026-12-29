import type { ReactNode } from 'react';

interface Props {
  label: string;
  children: ReactNode;
}

export const AnimatedDisclosure = (props: Props) => {
  const { label, children } = props;

  return (
    <details data-animated-disclosure>
      <summary>{label}</summary>
      <div>{children}</div>
    </details>
  );
};
