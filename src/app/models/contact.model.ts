export type ContactStatus = 'active' | 'inactive' | 'favorite';

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  status: ContactStatus;
}
