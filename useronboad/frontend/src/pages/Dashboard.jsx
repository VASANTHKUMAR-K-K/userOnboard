import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { userAPI } from '../api/endpoints';
import 'bootstrap/dist/css/bootstrap.min.css';

const Dashboard = () => {
  const [userCounts, setUserCounts] = useState({
    all: 0,
    today: 0,
    week: 0,
    month: 0,
    year: 0
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUserCounts();
  }, []);

  const fetchUserCounts = async () => {
    try {
      const filters = ['', 'today', 'week', 'month', 'year'];
      const results = {};

      const promises = filters.map((filter) =>
        userAPI.getUsersCount(filter).then((response) => ({
          filter: filter || 'all',
          count: response.data.total
        }))
      );

      const responses = await Promise.all(promises);

      responses.forEach(({ filter, count }) => {
        results[filter] = count;
      });

      setUserCounts(results);
      setLoading(false);
    } catch (error) {
      toast.error('Failed to load user counts');
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const StatCard = ({ title, count, icon, bgColor }) => (
    <div className="col-md-6 col-lg-4 mb-4">
      <div className={`card border-0 shadow-sm h-100 ${bgColor}`}>
        <div className="card-body text-center">
          <div className="mb-3" style={{ fontSize: '2.5rem' }}>
            {icon}
          </div>
          <h6 className="card-title text-muted mb-2">{title}</h6>
          <h2 className="card-text fw-bold">{count}</h2>
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="container d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-5">
        <div>
          <h1 className="mb-2">Dashboard</h1>
          <p className="text-muted">Welcome to your dashboard</p>
        </div>
        <div>
          <button className="btn btn-primary me-2" onClick={() => navigate('/profile')}>
            My Profile
          </button>
          <button className="btn btn-danger" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <h3 className="mb-4">User Statistics</h3>

      <div className="row">
        <StatCard title="Total Users" count={userCounts.all} icon="👥" bgColor="bg-light" />

        <StatCard title="Users Today" count={userCounts.today} icon="📅" bgColor="bg-info bg-opacity-10" />

        <StatCard title="Users This Week" count={userCounts.week} icon="📊" bgColor="bg-success bg-opacity-10" />

        <StatCard title="Users This Month" count={userCounts.month} icon="📈" bgColor="bg-warning bg-opacity-10" />

        <StatCard title="Users This Year" count={userCounts.year} icon="📉" bgColor="bg-danger bg-opacity-10" />
      </div>

      <div className="mt-5">
        <button className="btn btn-secondary" onClick={fetchUserCounts}>
          Refresh Stats
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
