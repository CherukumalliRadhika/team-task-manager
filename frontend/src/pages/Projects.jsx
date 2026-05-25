import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [showForm, setShowForm] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const fetchProjects = async () => {
    try {
      const res = await api.get('/projects/');
      setProjects(res.data);
    } catch {
      toast.error('Failed to load projects');
    }
  };

  useEffect(() => { fetchProjects(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post('/projects/', { name, description });
      toast.success('Project created!');
      setName('');
      setDescription('');
      setShowForm(false);
      fetchProjects();
    } catch {
      toast.error('Failed to create project');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📁 Projects</h1>
        <div>
          <button style={styles.navBtn} onClick={() => navigate('/')}>Dashboard</button>
          {user?.role === 'admin' && (
            <button style={styles.addBtn} onClick={() => setShowForm(!showForm)}>
              + New Project
            </button>
          )}
          <button style={styles.logoutBtn} onClick={logout}>Logout</button>
        </div>
      </div>

      {showForm && (
        <div style={styles.form}>
          <h3>Create New Project</h3>
          <form onSubmit={handleCreate}>
            <input style={styles.input} placeholder="Project Name"
              value={name} onChange={(e) => setName(e.target.value)} required />
            <input style={styles.input} placeholder="Description"
              value={description} onChange={(e) => setDescription(e.target.value)} />
            <button style={styles.addBtn} type="submit">Create</button>
          </form>
        </div>
      )}

      <div style={styles.grid}>
        {projects.length === 0 ? (
          <p style={styles.empty}>No projects yet. Create one!</p>
        ) : (
          projects.map((p) => (
            <div key={p.id} style={styles.card} onClick={() => navigate(`/projects/${p.id}`)}>
              <h3 style={styles.cardTitle}>📋 {p.name}</h3>
              <p style={styles.cardDesc}>{p.description || 'No description'}</p>
              <p style={styles.cardMeta}>👥 {p.project_members?.length || 0} members</p>
              <p style={styles.cardDate}>📅 {new Date(p.created_at).toLocaleDateString()}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { padding:'30px', background:'#f0f2f5', minHeight:'100vh' },
  header: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'30px' },
  title: { color:'#333', margin:0 },
  navBtn: { padding:'8px 16px', background:'#6b7280', color:'white', border:'none', borderRadius:'5px', cursor:'pointer', marginRight:'10px' },
  addBtn: { padding:'8px 16px', background:'#4f46e5', color:'white', border:'none', borderRadius:'5px', cursor:'pointer', marginRight:'10px' },
  logoutBtn: { padding:'8px 16px', background:'#ef4444', color:'white', border:'none', borderRadius:'5px', cursor:'pointer' },
  form: { background:'white', padding:'20px', borderRadius:'10px', marginBottom:'20px', boxShadow:'0 2px 10px rgba(0,0,0,0.1)' },
  input: { width:'100%', padding:'10px', marginBottom:'10px', borderRadius:'5px', border:'1px solid #ddd', fontSize:'14px', boxSizing:'border-box' },
  grid: { display:'grid', gridTemplateColumns:'repeat(3, 1fr)', gap:'20px' },
  card: { background:'white', padding:'20px', borderRadius:'10px', boxShadow:'0 2px 10px rgba(0,0,0,0.1)', cursor:'pointer', transition:'transform 0.2s' },
  cardTitle: { color:'#333', marginBottom:'10px' },
  cardDesc: { color:'#666', fontSize:'14px', marginBottom:'10px' },
  cardMeta: { color:'#888', fontSize:'12px' },
  cardDate: { color:'#888', fontSize:'12px' },
  empty: { color:'#888', fontSize:'16px' }
};