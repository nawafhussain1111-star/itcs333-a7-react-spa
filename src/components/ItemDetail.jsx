export default function ItemDetail({ item, onClose }) {
  if (!item) return null;

  const price = typeof item.price === 'number' ? `$${item.price.toFixed(2)}` : 'N/A';

  return (
    <section className="item-detail" aria-label="Item details">
      <h2>{item.name}</h2>
      <p>ID: {item.id}</p>
      <p>Price: {price}</p>
      <button type="button" onClick={onClose}>
        Close
      </button>
    </section>
  );
}
