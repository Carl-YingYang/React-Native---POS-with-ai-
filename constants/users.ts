export const USERS = {
  user1: {
    username: 'user1',
    password: 'user123',
    type: 'USER' as const,
    name: 'Carl Micky Nieva'
  },
  seller1: {
    username: 'seller1',
    password: 'seller123',
    type: 'SELLER' as const,
    name: 'QuickMart Store'
  },
  driver1: {
    username: 'driver1',
    password: 'driver123',
    type: 'DRIVER' as const,
    name: 'Juan Delivery Driver'
  }
};

export type UserType = 'USER' | 'SELLER' | 'DRIVER';
export type User = typeof USERS[keyof typeof USERS];