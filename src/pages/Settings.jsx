import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { getOwnProfile, updateOwnProfile } from '../services/profileService';
import { recordActivity } from '../services/activityService';

const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
export default function Settings(){
  const {user,profile:authProfile,refreshProfile}=useAuth();
  const [profile,setProfile]=useState({name:'',email:'',avatarUrl:''});
  const [profileLoading,setProfileLoading]=useState(true);
  const [notifications,setNotifications]=useState(()=>read('cloudpulse-notifications',true));
  const [email,setEmail]=useState(()=>read('cloudpulse-email',true));
  const [digest,setDigest]=useState(()=>read('cloudpulse-digest',false));
  const [theme,setTheme]=useState(()=>localStorage.getItem('cloudpulse-theme')||'dark');
  const [saved,setSaved]=useState(false);
  const [error,setError]=useState('');
  const [saving,setSaving]=useState(false);
  useEffect(()=>{document.documentElement.dataset.theme=theme;localStorage.setItem('cloudpulse-theme',theme);window.dispatchEvent(new Event('themeChange'))},[theme]);
  useEffect(()=>{localStorage.setItem('cloudpulse-notifications',JSON.stringify(notifications))},[notifications]);
  useEffect(()=>{localStorage.setItem('cloudpulse-email',JSON.stringify(email))},[email]);
  useEffect(()=>{localStorage.setItem('cloudpulse-digest',JSON.stringify(digest))},[digest]);

  useEffect(()=>{
    let active=true;

    const loadProfile=async()=>{
      setProfileLoading(true);
      setError('');
      try{
        const {data:{user:authenticatedUser},error:userError}=await supabase.auth.getUser();
        if(userError) throw userError;
        if(!authenticatedUser){
          if(active) setProfile({name:'',email:'',avatarUrl:''});
          return;
        }

        const profileRow=await getOwnProfile(authenticatedUser.id);
        if(!active) return;
        setProfile({
          name:profileRow?.full_name||authenticatedUser.user_metadata?.full_name||'',
          email:authenticatedUser.email||'',
          avatarUrl:profileRow?.avatar_url||'',
        });
      }catch(loadError){
        if(active){
          setError(loadError?.message||'Unable to load your profile.');
          setProfile(current=>({...current,email:user?.email||''}));
        }
      }finally{
        if(active) setProfileLoading(false);
      }
    };

    loadProfile();
    return ()=>{active=false};
  },[user?.id]);

  useEffect(()=>{
    if(authProfile){
      setProfile(current=>({
        ...current,
        name:authProfile.full_name||current.name,
        avatarUrl:authProfile.avatar_url||current.avatarUrl,
      }));
    }
  },[authProfile]);

  const Toggle=({checked,onChange,label})=><button type="button" role="switch" aria-checked={checked} aria-label={label} className={`toggle ${checked?'on':''}`} onClick={()=>onChange(!checked)}><i/></button>;

  const save=async event=>{
    event.preventDefault();
    if(!user)return;
    setSaving(true);
    setError('');
    setSaved(false);
    try{
      await updateOwnProfile(user.id,{full_name:profile.name.trim(),avatar_url:profile.avatarUrl.trim()});
      await recordActivity(user.id,{title:'Profile updated',detail:'Account profile information changed',type:'Settings'});
      await refreshProfile();
      setSaved(true);
      setTimeout(()=>setSaved(false),1800);
    }catch(saveError){
      setError(saveError?.message||'Unable to update your profile.');
    }finally{
      setSaving(false);
    }
  };

  return <>
    <div className="page-header"><div><h1>Settings</h1><p>Configure your profile and dashboard preferences.</p></div>{saved&&<span className="success-state">Preferences saved</span>}</div>
    <div className="settings-grid">
      <section className="settings-card"><h3>Profile</h3><form className="profile-form" onSubmit={save}>{error&&<div className="auth-message error" role="alert">{error}</div>}<label>Display name<input value={profile.name} onChange={e=>setProfile({...profile,name:e.target.value})} required disabled={profileLoading||saving}/></label><label>Email address<input type="email" value={profile.email} readOnly disabled={profileLoading}/></label><label>Avatar URL<input type="url" value={profile.avatarUrl} onChange={e=>setProfile({...profile,avatarUrl:e.target.value})} placeholder="https://example.com/avatar.png" disabled={profileLoading||saving}/></label><button className="primary-button" type="submit" disabled={profileLoading||saving}>{saving?'Saving…':'Save changes'}</button></form></section>
      <section className="settings-card"><h3>Appearance</h3><div className="setting-row"><div><strong>Dark interface</strong><small>Uses a low-light operations theme</small></div><Toggle checked={theme==='dark'} label="Dark interface" onChange={value=>setTheme(value?'dark':'light')}/></div></section>
      <section className="settings-card"><h3>Notifications</h3><div className="setting-row"><div><strong>Alert notifications</strong><small>Receive critical and warning alerts</small></div><Toggle checked={notifications} label="Alert notifications" onChange={setNotifications}/></div><div className="setting-row"><div><strong>Email notifications</strong><small>Send alert summaries to your email</small></div><Toggle checked={email} label="Email notifications" onChange={setEmail}/></div><div className="setting-row"><div><strong>Weekly digest</strong><small>Infrastructure performance summary</small></div><Toggle checked={digest} label="Weekly digest" onChange={setDigest}/></div></section>
    </div>
  </>;
}