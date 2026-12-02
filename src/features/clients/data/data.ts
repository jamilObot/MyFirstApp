export interface NewClientFormValues {
  fullName: string;
  phone: string;
  email: string;
  notes: string;
}

export const NEW_CLIENT_INITIAL_VALUES: NewClientFormValues = {
  fullName: 'Adaeze Mensah',
  phone: '+233 24 555 0182',
  email: 'adaeze@email.com',
  notes: 'Prefers fitted waist, full-length hems and soft lining.\nSensitive to heavy beading.',
};
