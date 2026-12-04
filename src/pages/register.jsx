import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Mail, LockKeyhole, UserRound, Gauge, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './auth.css';

export default function Register() {
  const { signUp } = useAuth();
  const [form,setForm]=useState({name:'',email:'',password:'',confirmPassword:''});
  const [errors,setErrors]=useState({});
  const [message,setMessage]=useState('');
  const [success,setSuccess]=useState(false);
  const [showPassword,setShowPassword]=useState(false);
  const [showConfirm,setShowConfirm]=useState(false);
  const [loading,setLoading]=useState(false);

  const change=event=>{const {name,value}=event.target;setForm(current=>({...current,[name]:value}));setErrors(current=>({...current,[name]:''}));setMessage('')};
  const submit=async event=>{
    event.preventDefault();
    const next={};
    if(!form.name.trim()) next.name='Please enter your full name.';
    if(!form.email.trim()) next.email='Please enter your email.';
    else if(!/^\S+@\S+\.\S+$/.test(form.email)) next.email='Please enter a valid email address.';
    if(!form.password) next.password='Please create a password.';
    else if(form.password.length<6) next.password='Password must contain at least 6 characters.';
    if(!form.confirmPassword) next.confirmPassword='Please confirm your password.';
    else if(form.password!==form.confirmPassword) next.confirmPassword='Passwords do not match.';
    setErrors(next);
    if(Object.keys(next).length)return;

    setLoading(true); setMessage('');
    try {
      const data=await signUp({email:form.email.trim(),password:form.password,name:form.name});
      if(!data.session) {
        setSuccess(true);
        setMessage('Registration successful. Please verify your email before signing in.');
      } else {
        setSuccess(true);
        setMessage('Registration successful. Redirecting to your dashboard…');
      }
    } catch(error) {
      setMessage(error.message); setSuccess(false);
    } finally {setLoading(false)}
  };

  return (
    <main className="auth-page">
      <section className="auth-card">
        <aside className="auth-brand">
          <Link className="auth-logo" to="/register">
            <span><Gauge size={20}/></span>CloudPulse
          </Link>
          <div>
            <span className="auth-eyebrow">Secure operations workspace</span>
            <h1>Build a clearer view of your cloud.</h1>
            <p>Create an account to access infrastructure monitoring and alert operations.</p>
          </div>
          <div className="auth-feature">
            <ShieldCheck size={18}/>
            <span>
              <strong>Protected dashboard</strong>
              <small>Supabase authentication enabled</small>
            </span>
          </div>
        </aside>
        <div className="auth-form-panel">
          <div className="auth-mobile-logo"><Gauge size={18}/> CloudPulse</div>
          <div className="auth-form-header">
            <h2>Create your account</h2>
            <p>Register for your CloudPulse workspace.</p>
          </div>

          {message&&<div className={`auth-message ${success?'success':'error'}`} role={success?'status':'alert'}>{message}</div>}
          <form onSubmit={submit} noValidate>
            <label className="auth-field">
              Full name
              <span className="auth-input">
                <UserRound size={17}/>
                <input name="name" value={form.name} onChange={change} placeholder="Alex Rivera" autoComplete="name"/>
              </span>
              {errors.name&&<small>{errors.name}</small>}
            </label>
            <label className="auth-field">
              Email address
              <span className="auth-input">
                <Mail size={17}/>
                <input name="email" type="email" value={form.email} onChange={change} placeholder="you@company.com" autoComplete="email"/>
              </span>
              {errors.email&&<small>{errors.email}</small>}
            </label>
            <label className="auth-field">
              Password
              <span className="auth-input">
                <LockKeyhole size={17}/>
                <input name="password" type={showPassword?'text':'password'} value={form.password} onChange={change} placeholder="At least 6 characters" autoComplete="new-password"/>
                <button type="button" aria-label={showPassword?'Hide password':'Show password'} onClick={()=>setShowPassword(value=>!value)}>
                  {showPassword?<EyeOff size={17}/>:<Eye size={17}/>}
                </button>
              </span>
              {errors.password&&<small>{errors.password}</small>}
            </label>
            <label className="auth-field">
              Confirm password
              <span className="auth-input">
                <LockKeyhole size={17}/>
                <input name="confirmPassword" type={showConfirm?'text':'password'} value={form.confirmPassword} onChange={change} placeholder="Repeat your password" autoComplete="new-password"/>
                <button type="button" aria-label={showConfirm?'Hide password':'Show password'} onClick={()=>setShowConfirm(value=>!value)}>
                  {showConfirm?<EyeOff size={17}/>:<Eye size={17}/>}
                </button>
              </span>
              {errors.confirmPassword&&<small>{errors.confirmPassword}</small>}
            </label>
            <button className="auth-submit" type="submit" disabled={loading}>
              {loading?'Creating account…':'Create account'}
            </button>
          </form>
          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </section>
    </main>
  );
}