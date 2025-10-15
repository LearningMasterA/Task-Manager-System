import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

export const fetchTasks = createAsyncThunk('tasks/fetch', async ({token})=>{
  const res = await axios.get(API + '/tasks', { headers: { Authorization: 'Bearer ' + token }});
  return res.data;
});

export const createTask = createAsyncThunk('tasks/create', async ({token, formData})=>{
  const res = await axios.post(API + '/tasks', formData, { headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'multipart/form-data' }});
  return res.data;
});

export const updateTask = createAsyncThunk('tasks/update', async ({token, id, task})=>{
  const res = await axios.put(API + '/tasks/' + id, task, { headers: { Authorization: 'Bearer ' + token }});
  return res.data;
});

const slice = createSlice({
  name: 'tasks',
  initialState: { list: [], status: 'idle', page: null },
  reducers: {},
  extraReducers: (builder)=>{
    builder.addCase(fetchTasks.fulfilled, (state, action)=>{
      state.page = action.payload;
      state.list = action.payload.content || [];
      state.status='idle';
    });
    builder.addCase(createTask.fulfilled, (state, action)=>{
      state.list.unshift(action.payload);
    });
    builder.addCase(updateTask.fulfilled, (state, action)=>{
      const idx = state.list.findIndex(t=>t.id===action.payload.id);
      if(idx>=0) state.list[idx]=action.payload;
    });
  }
});

export default slice.reducer;
