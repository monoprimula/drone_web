import React, { useState } from 'react';
import { Mail, Lock, LogIn, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import '../styles/Admin.css';

function Admin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [forgotPassword, setForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [message, setMessage] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === 'test@example.com' && password === '123') {
      setError('');
      navigate('/drone-info'); // ✔️ Burası drone-info'ya gitsin
    } else {
      setError('E-posta veya şifre hatalı. Lütfen tekrar deneyin.');
    }
  };

  const handleReset = (e) => {
    e.preventDefault();
    // Burada API çağrısı yapılabilir mail göndermek için
    setMessage('Yenileme talebiniz başarıyla gönderildi.');
    setResetEmail('');
    setTimeout(() => {
      setForgotPassword(false);
      setMessage('');
    }, 3000);
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <div className="login-header">
          <h1>Welcome Back</h1>
          <p>Sign in to continue to DroneTech</p>
        </div>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <Mail className="input-icon" size={20} />
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <Lock className="input-icon" size={20} />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-options">
            <label className="remember-me">
              <input type="checkbox"/>
              <span>Remember me</span>
            </label>
            <a onClick={()=>setForgotPassword(true)} className="forgot-password">Forgot password?</a>
          </div>

          {error && <p className="error-message">{error}</p>}

          <button type="submit" className="login-button">
            <LogIn size={20} /> Sign In
          </button>
        </form>
      </div>

      {forgotPassword && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="close-btn" onClick={()=>setForgotPassword(false)}>
              <X size={20}/>
            </button>
            {!message ? (
              <>
                <h3>Şifre Sıfırlama</h3>
                <form onSubmit={handleReset}>
                  <div className="input-group">
                    <Mail className="input-icon" size={20} />
                    <input
                      type="email"
                      placeholder="Email adresinizi girin"
                      value={resetEmail}
                      onChange={(e)=>setResetEmail(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="reset-button">Gönder</button>
                </form>
              </>
            ) : (
              <p className="success-message">{message}</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Admin;