import type { InputHTMLAttributes } from 'react';
import clsx from 'clsx';

import styles from './Input.module.scss';

type Props = InputHTMLAttributes<HTMLInputElement>;

type CustomProps = {
    color: "base" | "primary";
}

function Input({
    className,
    color,
    type,
    inputMode,
    id,
    name,
    value,
    onChange,
    autoComplete,
    pattern,
    placeholder,
    required,
    ...rest
}: Props & CustomProps) {
    console.log('Input');

    return (
        <input
            className={clsx(
                styles.Input,
                styles[`Input_${color}`],
                className
            )}
            type={type}
            inputMode={inputMode}
            id={id}
            name={name}
            value={value}
            onChange={onChange}
            autoComplete={autoComplete}
            pattern={pattern}
            placeholder={placeholder}
            required={required}
            {...rest}
        />
    );
}

export default Input;
