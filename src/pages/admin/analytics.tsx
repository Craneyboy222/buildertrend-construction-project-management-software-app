import { useState, useEffect } from 'react';
import axios from 'axios';
import { CircularProgress } from '@material-ui/core';
import { AnalyticsDashboard } from '../../components/AnalyticsDashboard';

const AdminAnalyticsPage = () => {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/admin/analytics')
      .then(response => {
        setAnalyticsData(response.data);
        setLoading(false);
      })
      .catch(err => {
        setError(err);
        setLoading(false);
      });
  }, []);

  if (loading) return <CircularProgress />;
  if (error) return <p>Error loading analytics data.</p>;
  return <AnalyticsDashboard data={analyticsData} />;
};

export default AdminAnalyticsPage;