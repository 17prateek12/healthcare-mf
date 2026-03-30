import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../service/firebase";
import useStore from "../store/useStore";

export default function AuthProvider({ children }: any) {
  const setUser    = useStore((s) => s.setUser);
  const setLoading = useStore((s) => s.setLoading);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return children;
}