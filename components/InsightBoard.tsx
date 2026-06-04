import React, { useEffect, useState } from 'react';
import { fetchInsights } from '../services/insightService';
import { Insight } from '../types';

const InsightBoard: React.FC = () => {
  const [insights, setInsights] = useState<Insight[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchInsights()
      .then(data => {
        setInsights(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message || 'Failed to load insights');
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading insights...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="insight-board">
      <h2>Insight Board</h2>
      <ul>
        {insights.map(ins => (
          <li key={ins.id}>
            <strong>{ins.title}:</strong> {ins.value}{' '}
            <small>({ins.date})</small>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InsightBoard;
