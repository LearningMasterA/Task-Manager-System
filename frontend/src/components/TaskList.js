import React from 'react';

export default function TaskList({tasks}) {
  if(!tasks || tasks.length===0) return <div className="alert alert-info">No tasks yet</div>;
  return (
    <div className="row">
      {tasks.map(t=>(
        <div className="col-md-6 mb-3" key={t.id || t._id}>
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">{t.title}</h5>
              <p className="card-text">{t.description}</p>
              <p className="card-text"><small className="text-muted">Priority: {t.priority} | Status: {t.status}</small></p>
              {t.attachments && t.attachments.length>0 && (
                <ul>
                  {t.attachments.map(a=>(
                    <li key={a.filename}><a href={(process.env.REACT_APP_API_URL || 'http://localhost:8080') + a.downloadUrl} target="_blank" rel="noreferrer">{a.originalName}</a></li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
