import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  createSweet,
  deleteSweet,
  listSweets,
  restockSweet,
  updateSweet,
} from '../api';
import { useAuth } from '../auth/AuthContext';
import type { Sweet } from '../types';

export default function AdminPage() {
  const { token, user } = useAuth();

  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [priceCents, setPriceCents] = useState(199);
  const [quantity, setQuantity] = useState(10);

  useEffect(() => {
    if (!token) return;
    listSweets(token)
      .then(setSweets)
      .catch((e) => setError(e?.message ?? 'Failed to load sweets'));
  }, [token]);

  if (user?.role !== 'ADMIN') {
    return (
      <div style={{ maxWidth: 700, margin: '40px auto' }}>
        <p>Admin access required.</p>
        <Link to="/">Back</Link>
      </div>
    );
  }

  async function onCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;

    setError(null);
    try {
      const created = await createSweet(token, { name, category, priceCents, quantity });
      setSweets((prev) => [created, ...prev]);
      setName('');
      setCategory('');
      setPriceCents(199);
      setQuantity(10);
    } catch (e: any) {
      setError(e?.message ?? 'Create failed');
    }
  }

  async function onDelete(id: string) {
    if (!token) return;
    setError(null);
    try {
      await deleteSweet(token, id);
      setSweets((prev) => prev.filter((s) => s.id !== id));
    } catch (e: any) {
      setError(e?.message ?? 'Delete failed');
    }
  }

  async function onRestock(id: string) {
    if (!token) return;
    setError(null);
    try {
      const updated = await restockSweet(token, id, 10);
      setSweets((prev) => prev.map((s) => (s.id === id ? updated : s)));
    } catch (e: any) {
      setError(e?.message ?? 'Restock failed');
    }
  }

  async function onQuickRename(id: string) {
    if (!token) return;
    const nextName = prompt('New name?');
    if (!nextName) return;

    setError(null);
    try {
      const updated = await updateSweet(token, id, { name: nextName });
      setSweets((prev) => prev.map((s) => (s.id === id ? updated : s)));
    } catch (e: any) {
      setError(e?.message ?? 'Update failed');
    }
  }

  return (
    <div style={{ maxWidth: 900, margin: '24px auto', padding: 12 }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ margin: 0 }}>Admin</h1>
        <Link to="/">Back to dashboard</Link>
      </header>

      <h2>Add sweet</h2>
      <form onSubmit={onCreate} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <input
          type="number"
          value={priceCents}
          onChange={(e) => setPriceCents(Number(e.target.value))}
          title="price in cents"
        />
        <input
          type="number"
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
        <button type="submit">Create</button>
      </form>

      {error ? <p style={{ color: 'crimson' }}>{error}</p> : null}

      <h2 style={{ marginTop: 24 }}>Manage sweets</h2>
      <div style={{ display: 'grid', gap: 8 }}>
        {sweets.map((s) => (
          <div
            key={s.id}
            style={{
              border: '1px solid #ddd',
              padding: 10,
              borderRadius: 8,
              display: 'flex',
              justifyContent: 'space-between',
              gap: 12,
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontWeight: 700 }}>{s.name}</div>
              <div style={{ opacity: 0.8 }}>
                {s.category} • ${(s.priceCents / 100).toFixed(2)} • qty {s.quantity}
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => onRestock(s.id)}>+10 stock</button>
              <button onClick={() => onQuickRename(s.id)}>Rename</button>
              <button onClick={() => onDelete(s.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
