type Errors = {
    email?: string;
    password?: string;
    confirmPassword?: string;
};

export const validateAuth = (
    email: string,
    password: string,
    confirmPassword?: string,
    isLogin?: boolean
): Errors => {
    const errors: Errors = {}; 

    if (!email) {
        errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
        errors.email = "Invalid Email Format";
    }

    if (!password) {
        errors.password = "Password is required";
    }

    if (!isLogin) {
        if (!password) {
            errors.password = "Password is required";
        } else if (password.length < 8) {
            errors.password = "Must be at least 8 characters";
        } else if (!/[A-Z]/.test(password)) {
            errors.password = "Must include an uppercase letter";
        } else if (!/[a-z]/.test(password)) {
            errors.password = "Must include a lowercase letter";
        } else if (!/[\W_]/.test(password)) {
            errors.password = "Must include a special character";
        }

        if (!confirmPassword) {
            errors.confirmPassword = "Confirm your password";
        } else if (confirmPassword !== password) {
            errors.confirmPassword = "Password do not match";
        }

    }

    return errors;
}
