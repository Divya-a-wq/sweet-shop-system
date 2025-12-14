import type { Sweet } from '../types';

export function SweetCard({
  sweet,
  onPurchase,
}: {
  sweet: Sweet;
  onPurchase: (sweetId: string) => void;
}) {
  const disabled = sweet.quantity <= 0;

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <div style={{ fontWeight: 700 }}>{sweet.name}</div>
          <div style={{ opacity: 0.8 }}>{sweet.category}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div>${(sweet.priceCents / 100).toFixed(2)}</div>
          <div style={{ opacity: 0.8 }}>In stock: {sweet.quantity}</div>
        </div>
      </div>

      <div style={{ marginTop: 12 }}>
        <button disabled={disabled} onClick={() => onPurchase(sweet.id)}>
          {disabled ? 'Out of stock' : 'Purchase'}
        </button>
      </div>
    </div>
  );
}
