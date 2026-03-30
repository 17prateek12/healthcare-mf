import { signOut } from "firebase/auth";
import { auth } from "./firebase";
import useStore from "../store/useStore";

export const logout = async () => {
    try {
        await signOut(auth);
        useStore.getState().setUser(null);
        window.location.href = '/login';
    } catch (error) {
        console.error("Logout Error: ", error);
    }
}