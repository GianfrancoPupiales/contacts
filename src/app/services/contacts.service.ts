import { Injectable, computed, effect, signal } from '@angular/core';
import { Contact } from '../models/contact.model';

@Injectable({ providedIn: 'root' })
export class ContactsService {
  private readonly _contacts = signal<Contact[]>([
    {
      id: 'c-001',
      name: 'Gianfranco Pupiales',
      email: 'gianfranco.pupiales@gmail.com',
      phone: '0963217211',
      role: 'Diseñador de Producto',
      status: 'favorite',
    },
    {
      id: 'c-002',
      name: 'Paula Yar',
      email: 'paula.yar23@hotmail.com',
      phone: '0984572319',
      role: 'Ingeniera Frontend',
      status: 'active',
    },
    {
      id: 'c-003',
      name: 'Yolanda Rovalino',
      email: 'yolanda.rovalino@outlook.com',
      phone: '0972183465',
      role: 'Gerente de Ingeniería',
      status: 'active',
    },
    {
      id: 'c-004',
      name: 'Anthony Morales',
      email: 'anthony.morales@gmail.com',
      phone: '0995847216',
      role: 'Científico de Datos',
      status: 'inactive',
    },
    {
      id: 'c-005',
      name: 'Byron Escorza',
      email: 'byron.escorza@yahoo.com',
      phone: '0987432156',
      role: 'Investigador UX',
      status: 'favorite',
    },
    {
      id: 'c-006',
      name: 'Erika Naula',
      email: 'erika.naula@gmail.com',
      phone: '0961273849',
      role: 'Ingeniera Backend',
      status: 'active',
    },
  ]);

  readonly contacts = this._contacts.asReadonly();
  readonly totalContacts = computed(() => this.contacts().length);
  readonly selectedContact = signal<Contact | null>(null);

  constructor() {
    effect(() => {
      const list = this.contacts();
      console.log('[ContactsService] contacts updated', {
        total: list.length,
        items: list,
      });
    });
  }

  addContact(contact: Contact): void {
    this._contacts.update(list => [contact, ...list]);
  }

  updateContactStatus(id: string): void {
    this._contacts.update(list =>
      list.map(contact =>
        contact.id === id
          ? {
              ...contact,
              status: contact.status === 'favorite' ? 'active' : 'favorite',
            }
          : contact,
      ),
    );

    const current = this.selectedContact();
    if (current?.id === id) {
      const refreshed = this._contacts().find(contact => contact.id === id) ?? null;
      this.selectedContact.set(refreshed);
    }
  }

  selectContact(contact: Contact): void {
    this.selectedContact.set(contact);
  }

  clearSelection(): void {
    this.selectedContact.set(null);
  }
}
