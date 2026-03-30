import { IoMdLogOut } from "react-icons/io";
import { logout } from '../service/logout';

const LogoutButton = () => {
    return (
        <button className='flex item-center justify-center px-2 py-2 border-2 border-gray-700 dark:border-white rounded-xl'
            onClick={logout}>
            <IoMdLogOut className='text-gray-700 dark:text-white' />
        </button>
    )
}

export default LogoutButton