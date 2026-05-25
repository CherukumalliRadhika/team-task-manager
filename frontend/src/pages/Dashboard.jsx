import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [stats, setStats] = useState({ todo: 0, in_progress: 0, done: 0, overdue: 0 });
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/tasks/dashboard/').then((res) => setStats(res.data)).catch(() => {});
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📊 Dashboard</h1>
        <div>
          <span style={styles.userInfo}>👤 {user?.email} ({user?.role})</span>
          <button style={styles.navBtn} onClick={() => navigate('/projects')}>Projects</button>
          <button style={styles.logoutBtn} onClick={logout}>Logout</button>
        </div>
      </div>
      <div style={styles.cards}>
        <div style={{...styles.card, background:'#6366f1'}}>
          <h2>{stats.todo}</h2><p>To Do</p>
        </div>
        <div style={{...styles.card, background:'#f59e0b'}}>
          <h2>{stats.in_progress}</h2><p>In Progress</p>
        </div>
        <div style={{...styles.card, background:'#10b981'}}>
          <h2>{stats.done}</h2><p>Done</p>
        </div>
        <div style={{...styles.card, background:'#ef4444'}}>
          <h2>{stats.overdue}</h2><p>Overdue</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { padding:'30px', background:'#f0f2f5', minHeight:'100vh' },
  header: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'30px' },
  title: { color:'#333', margin:0 },
  userInfo: { marginRight:'15px', color:'#666' },
  navBtn: { padding:'8px 16px', background:'#4f46e5', color:'white', border:'none', borderRadius:'5px', cursor:'pointer', marginRight:'10px' },
  logoutBtn: { padding:'8px 16px', background:'#ef4444', color:'white', border:'none', borderRadius:'5px', cursor:'pointer' },
  cards: { display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gap:'20px' },
  card: { padding:'30px', borderRadius:'10px', color:'white', textAlign:'center', boxShadow:'0 2px 10px rgba(0,0,0,0.1)' }
};