import React, {useState} from 'react';
import { useDispatch } from 'react-redux';
import { setToken } from '../authSlice';
import axios from 'axios';

export default function LoginForm(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const dispatch = useDispatch();

  async function login(){
    try{
      const res = await axios.post((process.env.REACT_APP_API_URL || 'http://localhost:8080/api') + '/auth/login', {email, password});
      dispatch(setToken(res.data.token));
      alert('Logged in');
    } catch(e){
      console.error(e);
      alert('Login failed');
    }
  }

  return (
    <div className="d-flex gap-2 mb-3">
      <input className="form-control" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="form-control" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn btn-primary" onClick={login}>Login</button>
    </div>
  );
}
