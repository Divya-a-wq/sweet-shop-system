import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { SweetCard } from './SweetCard';

describe('SweetCard', () => {
  it('disables purchase when quantity is 0', () => {
    render(
      <SweetCard
        sweet={{
          id: 's1',
          name: 'Gummy Bears',
          category: 'Candy',
          priceCents: 199,
          quantity: 0,
        }}
        onPurchase={vi.fn()}
      />, 
    );

    const btn = screen.getByRole('button', { name: /out of stock/i });
    expect(btn).toBeDisabled();
  });
});
