import { useState } from "react";
import AuthForm from "../services/AuthForm";
import useStore from "shell/store"
import { auth } from "shell/firebase"
import GoogleLogin from "./GoogleLogin";

const AuthCard = () => {
    const setUser = useStore((s: any) => s.setUser);
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="
            dark:bg-gray-800 
            p-6 shadow-lg rounded-xl 
            w-full max-w-md 
            flex flex-col gap-4
            border border-gray-100 dark:border-gray-700">
            <div>
                <h2 className="text-xl font-semibold mb-4 text-center text-gray-700 dark:text-white">
                    {isLogin ? "Sign In" : "Sign Up"}
                </h2>
                <AuthForm isLogin={isLogin} auth={auth} setUser={setUser} />
                <p
                    className="text-sm mt-4 text-blue-500 dark:text-blue-300 cursor-pointer text-center hover:underline"
                    onClick={() => setIsLogin(!isLogin)}
                >
                    {isLogin
                        ? "New user? Register here"
                        : "Already have an account? Login"}
                </p>
            </div>
            <hr className="border-gray-900 dark:border-gray-600" />
            <GoogleLogin />
        </div>
    )
}

export default AuthCard;