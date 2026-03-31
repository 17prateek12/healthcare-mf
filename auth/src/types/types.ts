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

export interface Patient {
  id: string;
  age: number;
  gender: string;
  condition: string;
  procedure: string;
  cost: number;
  lengthOfStay: number;
  readmission: boolean;
  outcome: string;
  satisfaction: number;
};