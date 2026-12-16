import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmed = name.trim();

    if (trimmed === '') {
      setError('Name is required.');
      return;
    }

    setError('');
    setSubmitting(true);
    try {
      await onAdd({ name: trimmed });
      setName('');
    } catch {
      setError('Could not save the item. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2>New item</h2>
      <label htmlFor="item-name">Name</label>
      <input
        id="item-name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        aria-invalid={error !== ''}
        aria-describedby={error ? 'item-name-error' : undefined}
      />
      {error && (
        <p id="item-name-error" className="form-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" disabled={submitting}>
        Add item
      </button>
    </form>
  );
}
