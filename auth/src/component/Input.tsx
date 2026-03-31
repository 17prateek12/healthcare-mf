import { type InputProps } from "../types/types"

const Input: React.FC<InputProps> = ({ label, type, value, placeholder, onChange, error }) => {
    return (
        <div className="mb-4">
            <label className="block text-sm font-medium mb-1 text-gray-600 dark:text-gray-200">{label}</label>
            <input
                type={type}
                value={value}
                placeholder={placeholder}
                onChange={onChange}
                className={`w-full px-4 py-2 border rounded-lg transition-colors duration-200
                    bg-gray-50 dark:bg-gray-600 
                    text-gray-800 dark:text-white
                    placeholder-gray-400 dark:placeholder-gray-300
                    focus:outline-none focus:ring-2
                    ${error
                        ? "border-red-400 focus:ring-red-400 dark:border-red-400"
                        : "border-gray-300 dark:border-gray-500 focus:ring-blue-400 dark:focus:ring-blue-300"
                    }`}
            />
            {error && <p className="text-red-500 dark:text-red-300 text-xs mt-1">{error}</p>}
        </div>
    )
}

export default Input