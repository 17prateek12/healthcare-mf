import { type ButtonProps } from "../types/types";

const Button: React.FC<ButtonProps> = ({ onClick, children, disabled }) => {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className={`w-full text-white py-2 rounded-lg mt-2 ${disabled?
                'bg-blue-200 dark:bg-gray-400' : 
                'bg-blue-500 dark:bg-gray-700 hover:bg-blue-700 hover:dark:bg-gray-900 dark:border-white dark:border-2'
            }`}
        >
            {children}
        </button>
    )
}

export default Button;