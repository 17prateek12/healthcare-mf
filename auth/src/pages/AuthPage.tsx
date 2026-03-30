import LeftSideCard from "../component/LeftSideCard"
import RightCard from "../component/RightCard"


const AuthPage = () => {
    return (
        <div className="min-h-screen grid md:grid-cols-2 grid-cols-1">
            <div className="md:flex hidden items-center justify-center p-8 md:bg-gray-200 md:dark:bg-[#0f172a]">
                <LeftSideCard />
            </div>
            <div className="flex items-center justify-center bg-gray-100 dark:bg-gray-700">
                <RightCard />
            </div>
        </div>
    )
}

export default AuthPage