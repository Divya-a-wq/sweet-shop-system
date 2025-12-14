export type Role = 'USER' | 'ADMIN';

export type User = {
  id: string;
  email: string;
  role: Role;
};

export type Sweet = {
  id: string;
  name: string;
  category: string;
  priceCents: number;
  quantity: number;
};
