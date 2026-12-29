import { useEffect, useId, useRef, useState } from 'react';

import styles from './styles.module.scss';

import type { KeyboardEvent } from 'react';

interface Props {
  label: string;
  placeholder: string;
  requiredMessage: string;
  disabled: boolean;
}

const states = ['AL', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FL', 'GA', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY',
  'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH',
  'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'];

export const ShippingStateSelect = (props: Props) => {
  const { label, placeholder, requiredMessage, disabled } = props;
  const [value, setValue] = useState('');
  const [active, setActive] = useState<number | null>(null);
  const [invalid, setInvalid] = useState(false);
  const [above, setAbove] = useState(false);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const typed = useRef({ prefix: '', time: 0 });
  const open = active !== null && !disabled;

  useEffect(() => {
    if (!open) return;

    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setActive(null);
    };

    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, [open]);

  useEffect(() => {
    if (!open || active === null) return;

    const panel = list.current;
    const option = panel?.children[active] as HTMLElement | undefined;

    if (!panel || !option) return;

    const optionTop = option.offsetTop;
    const optionBottom = optionTop + option.offsetHeight;

    if (optionTop < panel.scrollTop) panel.scrollTop = optionTop;

    if (optionBottom > panel.scrollTop + panel.clientHeight) panel.scrollTop = optionBottom - panel.clientHeight;
  }, [active, open]);

  const openAt = (index: number) => {
    const rect = trigger.current?.getBoundingClientRect();

    if (rect) {
      const roomBelow = (window.visualViewport?.height ?? window.innerHeight) - rect.bottom;
      setAbove(roomBelow < 248 && rect.top > roomBelow);
    }

    setActive(index);
  };

  const select = (code: string) => {
    setValue(code);
    setInvalid(false);
    setActive(null);
  };

  const handleKeys = (event: KeyboardEvent<HTMLButtonElement>) => {
    const { key } = event;
    const selected = states.indexOf(value);

    switch (key) {
      case 'ArrowDown':

      case 'ArrowUp': {
        event.preventDefault();
        const delta = key === 'ArrowDown' ? 1 : -1;
        const edge = delta > 0 ? 0 : states.length - 1;

        if (!open) {
          openAt(selected === -1 ? edge : selected);
          return;
        }

        setActive(Math.min(states.length - 1, Math.max(0, active + delta)));
        return;
      }

      case 'Home':
      case 'End':
        if (!open) return;

        event.preventDefault();
        setActive(key === 'Home' ? 0 : states.length - 1);
        return;
      case 'Enter':
      case ' ':
        if (!open) return;

        event.preventDefault();
        select(states[active]);
        return;
      case 'Escape':
        if (!open) return;

        event.preventDefault();
        event.stopPropagation();
        setActive(null);
        return;

      default: {
        if (!/^[a-z]$/i.test(key) || event.altKey || event.ctrlKey || event.metaKey) return;

        event.preventDefault();
        const letter = key.toUpperCase();
        const time = Date.now();
        const previous = typed.current;
        const prefix = time - previous.time < 650 ? previous.prefix + letter : letter;
        const match = states.findIndex(state => state.startsWith(prefix));
        const start = active ?? selected;
        const next = match !== -1 ? match : states.findIndex((state, index) => index > start && state.startsWith(letter));
        const fallback = next === -1 ? states.findIndex(state => state.startsWith(letter)) : next;

        typed.current = { prefix: match === -1 ? letter : prefix, time };

        if (fallback !== -1) openAt(fallback);
      }
    }
  };

  return (
    <div className={styles.field} ref={root}>
      <label id={`${id}-label`} htmlFor={`${id}-trigger`}>{label}</label>
      <div className={styles.dropdown}>
        <button
          ref={trigger}
          id={`${id}-trigger`}
          type='button'
          className={styles.trigger}
          role='combobox'
          aria-labelledby={`${id}-label`}
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open ? `${id}-option-${active}` : undefined}
          aria-required='true'
          aria-invalid={invalid || undefined}
          aria-describedby={invalid ? `${id}-value ${id}-error` : `${id}-value`}
          disabled={disabled}
          onBlur={() => setActive(null)}
          onClick={() => {
            if (open) setActive(null);
            else openAt(Math.max(0, states.indexOf(value)));
          }}
          onKeyDown={handleKeys}
        >
          <span id={`${id}-value`}>{value || placeholder}</span>
          <svg width='14' height='14' viewBox='0 0 16 16' fill='none' stroke='currentColor' strokeWidth='1.8' aria-hidden='true'>
            <path d='m3 6 5 5 5-5' strokeLinecap='round' strokeLinejoin='round'/>
          </svg>
        </button>
        <select
          id={`${id}-native`}
          className={styles.native}
          name='state'
          autoComplete='shipping address-level1'
          aria-hidden='true'
          tabIndex={-1}
          required
          value={value}
          onChange={event => select(event.target.value)}
          onInvalid={event => {
            event.preventDefault();
            setInvalid(true);

            const firstInvalid = event.currentTarget.form?.querySelector('input:invalid, select:invalid');

            if (firstInvalid?.id === event.currentTarget.id) trigger.current?.focus();
          }}
        >
          <option value='' disabled>{placeholder}</option>
          {states.map(code => <option key={code} value={code}>{code}</option>)}
        </select>
        <ul
          ref={list}
          id={`${id}-list`}
          className={above ? `${styles.list} ${styles.above}` : styles.list}
          role='listbox'
          aria-labelledby={`${id}-label`}
          tabIndex={-1}
          hidden={!open}
        >
          {states.map((code, index) => (
            <li
              id={`${id}-option-${index}`}
              key={code}
              role='option'
              aria-selected={value === code}
              data-active={index === active}
              className={styles.option}
              onMouseDown={event => event.preventDefault()}
              onClick={() => {
                select(code);
                trigger.current?.focus({ preventScroll: true });
              }}
            >
              {code}
            </li>
          ))}
        </ul>
      </div>
      {invalid && <span className={styles.error} id={`${id}-error`} role='alert'>{requiredMessage}</span>}
    </div>
  );
};
