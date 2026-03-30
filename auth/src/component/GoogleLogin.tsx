import { useState } from 'react';
import Button from '../reusable-component/Button';
import { GoogleAuthProviderService } from "../services/GoogleAuthProviderService";

const GoogleLogin = () => {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setError(null);
    setLoading(true);
    try {
      await GoogleAuthProviderService();
    } catch (err: any) {
      setError(err.message || 'Google sign-in failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Button onClick={handleClick} disabled={loading}>
        {loading ? 'Signing in...' : 'Sign in with Google'}
      </Button>
      {error && (
        <p style={{ color: 'red', fontSize: '13px', marginTop: '8px' }}>{error}</p>
      )}
    </div>
  );
};

export default GoogleLogin;
