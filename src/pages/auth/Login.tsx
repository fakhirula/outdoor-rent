import { useState } from 'react';
import { API } from '@/api';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      const res = await API.post('/login', { email, password });
      localStorage.setItem('token', res.data.token);
      window.location.href = '/'; // redirect setelah login
    } catch (err) {
      alert('Login gagal');
    }
  };

  return (
      <div className="p-8">
          
      <input className='border border-amber-500' value={email} onChange={e => setEmail(e.target.value)} />
      <input className='border border-amber-500' type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}
