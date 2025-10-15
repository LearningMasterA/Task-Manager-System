import React, {useState} from 'react';

export default function TaskForm({onCreate}){
  const [title,setTitle]=useState('');
  const [description,setDescription]=useState('');
  const [priority,setPriority]=useState('MEDIUM');
  const [dueDate,setDueDate]=useState('');
  const [files,setFiles]=useState([]);

  function onFiles(e){
    setFiles(Array.from(e.target.files).slice(0,3));
  }

  async function submit(e){
    e.preventDefault();
    const fd = new FormData();
    const task = { title, description, status: 'TODO', priority, dueDate: dueDate || null };
    fd.append('task', new Blob([JSON.stringify(task)], { type: 'application/json' }));
    files.forEach(f=>fd.append('files', f));
    await onCreate(fd);
    setTitle(''); setDescription(''); setFiles([]); setDueDate('');
  }

  return (
    <form onSubmit={submit} className="row g-2">
      <div className="col-12">
        <input className="form-control" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
      </div>
      <div className="col-12">
        <textarea className="form-control" placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} rows="3" />
      </div>
      <div className="col-md-4">
        <select className="form-select" value={priority} onChange={e=>setPriority(e.target.value)}>
          <option>LOW</option>
          <option>MEDIUM</option>
          <option>HIGH</option>
        </select>
      </div>
      <div className="col-md-4">
        <input className="form-control" type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
      </div>
      <div className="col-md-4">
        <input className="form-control" type="file" accept="application/pdf" multiple onChange={onFiles} />
      </div>
      <div className="col-12">
        <button className="btn btn-success">Create Task</button>
      </div>
    </form>
  );
}
