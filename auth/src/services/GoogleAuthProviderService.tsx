import { 
  GoogleAuthProvider, 
  signInWithRedirect, 
  getRedirectResult 
} from 'firebase/auth';
import useStore from "shell/store";
import { auth } from "shell/firebase";

const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: 'select_account' });

// Call this on button click
export const GoogleAuthProviderService = async () => {
  await signInWithRedirect(auth, provider);
  // Page will redirect to Google then come back
};

// Call this once on app mount in your shell App.tsx
export const handleGoogleRedirectResult = async () => {
  const { setUser } = useStore.getState();
  try {
    const result = await getRedirectResult(auth);
    if (result?.user) {
      setUser(result.user);
    }
  } catch (error: any) {
    console.error('Redirect result error:', error.message);
  }
};