import { type Headers } from "../types/types";

const Header: React.FC<Headers> = ({lineOne, label}) => {
  return (
    <header>
      <h1 className="text-xl font-semibold text-gray-900 dark:text-white">
        {lineOne}
      </h1>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        {label}
      </p>
    </header>
  )
}

export default Header