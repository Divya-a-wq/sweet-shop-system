import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  listSweets,
  purchaseSweet,
  searchSweets,
} from '../api';
import { useAuth } from '../auth/AuthContext';
import { SweetCard } from '../components/SweetCard';
import type { Sweet } from '../types';

export default function DashboardPage() {
  const { token, user, logout } = useAuth();

  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    listSweets(token)
      .then(setSweets)
      .catch((e) => setError(e?.message ?? 'Failed to load sweets'));
  }, [token]);

  async function doSearch() {
    if (!token) return;
    setError(null);
    try {
      const res = await searchSweets(token, {
        name: name || undefined,
        category: category || undefined,
      });
      setSweets(res);
    } catch (e: any) {
      setError(e?.message ?? 'Search failed');
    }
  }

  async function onPurchase(sweetId: string) {
    if (!token) return;
    try {
      const updated = await purchaseSweet(token, sweetId, 1);
      setSweets((prev) => prev.map((s) => (s.id === updated.id ? updated : s)));
    } catch (e: any) {
      setError(e?.message ?? 'Purchase failed');
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '24px auto', padding: 12 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ margin: 0 }}>Sweet Shop</h1>
          <div style={{ opacity: 0.8 }}>Signed in as {user?.email}</div>
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {user?.role === 'ADMIN' ? <Link to="/admin">Admin</Link> : null}
          <button onClick={logout}>Logout</button>
        </div>
      </header>

      <section style={{ marginTop: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <button onClick={doSearch}>Search</button>
      </section>

      {error ? <p style={{ color: 'crimson' }}>{error}</p> : null}

      <section
        style={{
          marginTop: 16,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: 12,
        }}
      >
        {sweets.map((sweet) => (
          <SweetCard key={sweet.id} sweet={sweet} onPurchase={onPurchase} />
        ))}
      </section>
    </div>
  );
}
