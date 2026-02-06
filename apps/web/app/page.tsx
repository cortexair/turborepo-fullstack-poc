'use client';

import { useState, useEffect } from 'react';
import type { User, Item, ApiResponse } from '@repo/shared-types';
import { usersApi, itemsApi, healthApi } from '@/lib/api-client';

export default function Home() {
  const [health, setHealth] = useState<string>('checking...');
  const [users, setUsers] = useState<User[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        // Check health
        const healthRes = await healthApi.check();
        setHealth(healthRes.success ? '✅ API Healthy' : '❌ API Error');

        // Fetch users
        const usersRes = await usersApi.list();
        if (usersRes.success && usersRes.data) {
          setUsers(usersRes.data);
        }

        // Fetch items
        const itemsRes = await itemsApi.list();
        if (itemsRes.success && itemsRes.data) {
          setItems(itemsRes.data);
        }
      } catch (err) {
        setHealth('❌ API Unreachable');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  const createUser = async () => {
    const res = await usersApi.create({
      email: `user-${Date.now()}@example.com`,
      name: `User ${users.length + 1}`,
      password: 'demo',
    });
    if (res.success && res.data) {
      setUsers([...users, res.data]);
    }
  };

  const createItem = async () => {
    const res = await itemsApi.create({
      title: `Item ${items.length + 1}`,
      description: 'Created from frontend',
      status: 'draft',
    });
    if (res.success && res.data) {
      setItems([...items, res.data]);
    }
  };

  return (
    <div>
      <section style={{ marginBottom: '2rem' }}>
        <h2>API Status</h2>
        <p>{health}</p>
      </section>

      <section style={{ marginBottom: '2rem' }}>
        <h2>Users ({users.length})</h2>
        <button onClick={createUser} style={{ marginBottom: '1rem' }}>
          + Add User
        </button>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul>
            {users.map((user) => (
              <li key={user.id}>
                <strong>{user.name}</strong> - {user.email}
              </li>
            ))}
            {users.length === 0 && <li>No users yet</li>}
          </ul>
        )}
      </section>

      <section>
        <h2>Items ({items.length})</h2>
        <button onClick={createItem} style={{ marginBottom: '1rem' }}>
          + Add Item
        </button>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <strong>{item.title}</strong> - {item.status}
                <br />
                <small>{item.description}</small>
              </li>
            ))}
            {items.length === 0 && <li>No items yet</li>}
          </ul>
        )}
      </section>

      <section style={{ marginTop: '3rem', padding: '1rem', background: '#f5f5f5' }}>
        <h3>Type Safety Demo</h3>
        <p>
          This frontend uses the same TypeScript types as the backend:
        </p>
        <pre style={{ background: '#fff', padding: '1rem' }}>
          {`import type { User, Item, ApiResponse } from '@repo/shared-types';`}
        </pre>
        <p>
          Any type change in the shared-types package will cause compile errors
          in both frontend and backend if not handled properly.
        </p>
      </section>
    </div>
  );
}
