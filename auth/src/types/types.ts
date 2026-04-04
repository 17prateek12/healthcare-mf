export interface ButtonProps {
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    children: React.ReactNode;
    disabled?: boolean;
}

export interface InputProps {
    label: string;
    type?: string;
    min?: number;
    max?: number;
    placeholder: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    error?: string;
}

export interface StatsProp {
    fig: string;
    label: string;
}
