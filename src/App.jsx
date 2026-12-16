// ITCS333 A7 — React SPA — Nawaf Husain (202403489)
import { useCallback, useEffect, useState } from 'react';
import { fetchItems, createItem } from './api';
import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';
import { Loading, ErrorMessage } from './components/StatusMessage';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState(null);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchItems();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Failed to load items.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  async function handleAdd(newItem) {
    const created = await createItem(newItem);
    // refresh the list with the newly created item
    setItems((prev) => [...prev, created]);
  }

  const selectedItem = items.find((item) => item.id === selectedId) || null;

  return (
    <div className="app">
      <h1>Items</h1>

      {loading && <Loading />}
      {!loading && error && <ErrorMessage message={error} onRetry={loadItems} />}
      {!loading && !error && (
        <ItemList items={items} selectedId={selectedId} onSelect={setSelectedId} />
      )}

      <ItemDetail item={selectedItem} onClose={() => setSelectedId(null)} />

      <AddItemForm onAdd={handleAdd} />
    </div>
  );
}
