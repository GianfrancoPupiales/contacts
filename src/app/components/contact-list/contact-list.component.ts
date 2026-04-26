import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Contact } from '../../models/contact.model';
import { ContactsService } from '../../services/contacts.service';
import { ContactCardComponent } from '../contact-card/contact-card.component';
import { ContactDetailComponent } from '../contact-detail/contact-detail.component';

const SAMPLE_CONTACTS: ReadonlyArray<Omit<Contact, 'id'>> = [
  {
    name: 'Carlos Yupa',
    email: 'carlos.yupa@nttdata.com',
    phone: '0987612345',
    role: 'Diseñador UX',
    status: 'active',
  },
  {
    name: 'Melany Enriquez',
    email: 'melany.enriquez@nttdata.com',
    phone: '0995123456',
    role: 'Desarrolladora Móvil',
    status: 'favorite',
  },
  {
    name: 'Anthony Guerra',
    email: 'anthony.guerra@nttdata.com',
    phone: '0961234567',
    role: 'Product Manager',
    status: 'active',
  },
  {
    name: 'Alexander Morales',
    email: 'alexander.morales@nttdata.com',
    phone: '0978543219',
    role: 'DevOps Engineer',
    status: 'inactive',
  },
  {
    name: 'Emilia Moreno',
    email: 'emilia.moreno@nttdata.com',
    phone: '0954321678',
    role: 'QA Engineer',
    status: 'active',
  },
];

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [ContactCardComponent, ContactDetailComponent],
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactListComponent {
  private readonly contactsService = inject(ContactsService);
  private readonly sampleCursor = signal(0);

  readonly contacts = this.contactsService.contacts;
  readonly totalContacts = this.contactsService.totalContacts;
  readonly selectedContact = this.contactsService.selectedContact;

  onFavoriteToggled(contactId: string): void {
    this.contactsService.updateContactStatus(contactId);
  }

  onViewDetail(contact: Contact): void {
    this.contactsService.selectContact(contact);
  }

  onCloseDetail(): void {
    this.contactsService.clearSelection();
  }

  onAddContact(): void {
    const cursor = this.sampleCursor();
    const template = SAMPLE_CONTACTS[cursor % SAMPLE_CONTACTS.length];
    this.sampleCursor.set(cursor + 1);

    this.contactsService.addContact({
      ...template,
      id: this.generateId(),
    });
  }

  private generateId(): string {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }
    return `c-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  }
}
