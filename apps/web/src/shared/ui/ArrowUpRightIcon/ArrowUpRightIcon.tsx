interface Props {
  className?: string;
}

export const ArrowUpRightIcon = (props: Props) => (
  <svg
    className={props.className}
    width='1em'
    height='1em'
    viewBox='0 0 16 16'
    fill='none'
    aria-hidden='true'
    style={{ verticalAlign: '-0.125em', flexShrink: 0 }}
  >
    <path d='M4 12l8-8M5 4h7v7' stroke='currentColor' strokeWidth='1.5' strokeLinecap='round' strokeLinejoin='round'/>
  </svg>
);
