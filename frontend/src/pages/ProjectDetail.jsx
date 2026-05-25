import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function ProjectDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title:'', description:'', priority:'medium', due_date:'', status:'todo' });

  const fetchTasks = async () => {
    try {
      const res = await api.get(`/tasks/?project=${id}`);
      setTasks(res.data);
    } catch {
      toast.error('Failed to load tasks');
    }
  };

  useEffect(() => { fetchTasks(); }, [id]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/tasks/', { ...form, project: id });
      toast.success('Task created!');
      setForm({ title:'', description:'', priority:'medium', due_date:'', status:'todo' });
      setShowForm(false);
      fetchTasks();
    } catch {
      toast.error('Failed to create task');
    }
  };

  const updateStatus = async (taskId, status) => {
    try {
      const task = tasks.find(t => t.id === taskId);
      await api.put(`/tasks/${taskId}/`, { ...task, status });
      fetchTasks();
    } catch {
      toast.error('Failed to update task');
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}/`);
      toast.success('Task deleted!');
      fetchTasks();
    } catch {
      toast.error('Failed to delete task');
    }
  };

  const columns = ['todo', 'in_progress', 'done'];
  const colNames = { todo:'📝 To Do', in_progress:'⚙️ In Progress', done:'✅ Done' };
  const colColors = { todo:'#6366f1', in_progress:'#f59e0b', done:'#10b981' };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📋 Project Tasks</h1>
        <div>
          <button style={styles.navBtn} onClick={() => navigate('/projects')}>← Back</button>
          <button style={styles.addBtn} onClick={() => setShowForm(!showForm)}>+ Add Task</button>
        </div>
      </div>

      {showForm && (
        <div style={styles.form}>
          <h3>Create New Task</h3>
          <form onSubmit={handleCreate}>
            <input style={styles.input} placeholder="Task Title"
              value={form.title} onChange={(e) => setForm({...form, title:e.target.value})} required />
            <input style={styles.input} placeholder="Description"
              value={form.description} onChange={(e) => setForm({...form, description:e.target.value})} />
            <select style={styles.input} value={form.priority}
              onChange={(e) => setForm({...form, priority:e.target.value})}>
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
            <input style={styles.input} type="date"
              value={form.due_date} onChange={(e) => setForm({...form, due_date:e.target.value})} />
            <button style={styles.addBtn} type="submit">Create Task</button>
          </form>
        </div>
      )}

      <div style={styles.board}>
        {columns.map(col => (
          <div key={col} style={styles.column}>
            <h3 style={{...styles.colTitle, background:colColors[col]}}>{colNames[col]}</h3>
            {tasks.filter(t => t.status === col).map(task => (
              <div key={task.id} style={styles.task}>
                <h4 style={styles.taskTitle}>{task.title}</h4>
                <p style={styles.taskDesc}>{task.description}</p>
                <span style={{...styles.badge, background: task.priority==='high'?'#ef4444':task.priority==='medium'?'#f59e0b':'#10b981'}}>
                  {task.priority}
                </span>
                {task.due_date && <p style={styles.taskDate}>📅 {task.due_date}</p>}
                <div style={styles.taskActions}>
                  {col !== 'todo' && (
                    <button style={styles.moveBtn} onClick={() => updateStatus(task.id, col==='in_progress'?'todo':'in_progress')}>◀</button>
                  )}
                  {col !== 'done' && (
                    <button style={styles.moveBtn} onClick={() => updateStatus(task.id, col==='todo'?'in_progress':'done')}>▶</button>
                  )}
                  {user?.role === 'admin' && (
                    <button style={styles.deleteBtn} onClick={() => deleteTask(task.id)}>🗑</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { padding:'30px', background:'#f0f2f5', minHeight:'100vh' },
  header: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px' },
  title: { color:'#333', margin:0 },
  navBtn: { padding:'8px 16px', background:'#6b7280', color:'white', border:'none', borderRadius:'5px', cursor:'pointer', marginRight:'10px' },
  addBtn: { padding:'8px 16px', background:'#4f46e5', color:'white', border:'none', borderRadius:'5px', cursor:'pointer' },
  form: { background:'white', padding:'20px', borderRadius:'10px', marginBottom:'20px', boxShadow:'0 2px 10px rgba(0,0,0,0.1)' },
  input: { width:'100%', padding:'10px', marginBottom:'10px', borderRadius:'5px', border:'1px solid #ddd', fontSize:'14px', boxSizing:'border-box' },
  board: { display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'20px' },
  column: { background:'white', borderRadius:'10px', overflow:'hidden', boxShadow:'0 2px 10px rgba(0,0,0,0.1)' },
  colTitle: { color:'white', padding:'15px', margin:0, textAlign:'center' },
  task: { padding:'15px', borderBottom:'1px solid #f0f0f0' },
  taskTitle: { margin:'0 0 5px 0', color:'#333' },
  taskDesc: { color:'#666', fontSize:'13px', margin:'0 0 8px 0' },
  badge: { color:'white', padding:'2px 8px', borderRadius:'10px', fontSize:'11px' },
  taskDate: { color:'#888', fontSize:'12px', margin:'5px 0' },
  taskActions: { display:'flex', gap:'5px', marginTop:'10px' },
  moveBtn: { padding:'4px 8px', background:'#e5e7eb', border:'none', borderRadius:'4px', cursor:'pointer' },
  deleteBtn: { padding:'4px 8px', background:'#fee2e2', border:'none', borderRadius:'4px', cursor:'pointer' }
};