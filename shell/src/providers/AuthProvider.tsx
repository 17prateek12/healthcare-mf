import { useEffect } from "react";
import { auth } from "../service/firebase";
import useStore from "../store/useStore";
import { onAuthStateChanged, getRedirectResult } from "firebase/auth";


export default function AuthProvider({ children }: React.PropsWithChildren) {
  const setUser = useStore((s) => s.setUser);
  const setLoading = useStore((s) => s.setLoading);

  useEffect(() => {
    getRedirectResult(auth)
      .then((result) => {
        if (result?.user) setUser(result.user);
      })
      .catch((err) => {
        console.error("Redirect result error:", err.message);
      });
    const unsub = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return children;
}