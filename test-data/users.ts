export const USERS = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
} as const;

export const CHECKOUT_INFO = {
  firstName: 'Precious',
  lastName: 'Uzebu',
  postalCode: '100001',
} as const;
