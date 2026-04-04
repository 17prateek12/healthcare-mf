import { useState, useEffect } from "react";
import Input from "../component/Input";
import { validateAuth } from "../utils/validateAuth";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, type User } from "firebase/auth";
import Button from "../component/Button";

interface Props {
    isLogin: boolean;
    auth: any;
    setUser: (user: User | null) => void
}

const AuthForm: React.FC<Props> = ({ isLogin, auth, setUser }) => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [errors, setErrors] = useState<any>({});
    const [firebaseError, setFirebaseError] = useState("");
    const [touched, setTouched] = useState({
        email: false,
        confirmPassword: false,
        password: false,
    });

    useEffect(() => {
        const validationErrors = validateAuth(email, password, confirmPassword, isLogin);
        setErrors(validationErrors);
    }, [email, password, confirmPassword, isLogin]);

    const isFormValid =
        Object.values(errors).every((err) => !err) &&
        email &&
        password &&
        (isLogin || confirmPassword);

    const handleSubmit = async () => {
        setFirebaseError("");

        if (!isFormValid) {
            return;
        }
        console.log("Submit going")
        try {
            let res;
            if (isLogin) {
                res = await signInWithEmailAndPassword(auth, email, password);
            } else {
                res = await createUserWithEmailAndPassword(auth, email, password)
            }
            setUser(res.user);
        } catch (err: any) {
            setFirebaseError(err.message);
        }
    }


    return (
        <form className="space-y-2 bg-transparent">
            <Input
                label="Email"
                type="text"
                value={email}
                placeholder="Enter the email"
                onChange={(e) => {
                    setEmail(e.target.value);
                    setTouched((t) => ({ ...t, email: true }));
                }}
                error={touched.email ? errors.email : ""}
            />
            <div className="relative">
                <Input
                    label="Password"
                    type="password"
                    value={password}
                    placeholder="Enter the password"
                    onChange={(e) => {
                        setPassword(e.target.value);
                        setTouched((t) => ({ ...t, password: true }));
                    }}
                    error={touched.password ? errors.password : ""}
                />

            </div>
            {
                !isLogin && (
                    <Input
                        label="Password"
                        type="password"
                        value={confirmPassword}
                        placeholder="Confirm the password"
                        onChange={(e) => {
                            setConfirmPassword(e.target.value);
                            setTouched((t) => ({ ...t, confirmPassword: true }))
                        }}
                        error={touched.confirmPassword ? errors.confirmPassword : ""}
                    />
                )
            }
            {firebaseError && (
                <p className="text-red-500 text-sm mt-2">{firebaseError}</p>
            )}
            <Button disabled={!isFormValid} onClick={handleSubmit}>
                {isLogin ? "Sign In" : "Sign Up"}
            </Button>
        </form>
    )
}

export default AuthForm 