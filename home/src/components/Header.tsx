import { type Headers } from "../types/types";
import TypingText from "./TypingText";

const Header: React.FC<Headers> = ({ lineOne, label }) => {
  return (
    <header>
      <h1 className="text-2xl font-semibold">
        <TypingText text={lineOne} />
      </h1>
      <p className="text-sm text-gray-500">
        <TypingText text={label} speed={18} />
      </p>
    </header>
  )
}

export default Header