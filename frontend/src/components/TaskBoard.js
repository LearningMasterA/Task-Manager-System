import React, {useEffect, useState} from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTasks, createTask } from '../tasksSlice';
import TaskForm from './TaskForm';
import TaskList from './TaskList';
import Card from 'react-bootstrap/Card';

export default function TaskBoard(){
  const auth = useSelector(s=>s.auth);
  const tasks = useSelector(s=>s.tasks.list);
  const dispatch = useDispatch();
  const [refresh,setRefresh]=useState(0);

  useEffect(()=>{
    if(auth.token) dispatch(fetchTasks({token: auth.token}));
  },[auth.token, refresh, dispatch]);

  async function handleCreate(formData){
    await dispatch(createTask({token: auth.token, formData}));
    setRefresh(r=>r+1);
  }

  return (
    <>
      <Card className="mb-3">
        <Card.Body>
          <TaskForm onCreate={handleCreate} />
        </Card.Body>
      </Card>
      <TaskList tasks={tasks} />
    </>
  );
}
