import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Contact } from '../../models/contact.model';
import { ContactCardComponent } from '../contact-card/contact-card.component';
import { ContactDetailComponent } from '../contact-detail/contact-detail.component';

@Component({
  selector: 'app-contact-list',
  standalone: true,
  imports: [ContactCardComponent, ContactDetailComponent],
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactListComponent {
  contacts: Contact[] = [
    {
      id: 1,
      name: 'Gianfranco Pupiales',
      email: 'gianfranco.pupiales@gmail.com',
      phone: '0963217211',
      role: 'Diseñador de Producto',
      status: 'favorite',
    },
    {
      id: 2,
      name: 'Paula Yar',
      email: 'paula.yar23@hotmail.com',
      phone: '0984572319',
      role: 'Ingeniera Frontend',
      status: 'active',
    },
    {
      id: 3,
      name: 'Yolanda Rovalino',
      email: 'yolanda.rovalino@outlook.com',
      phone: '0972183465',
      role: 'Gerente de Ingeniería',
      status: 'active',
    },
    {
      id: 4,
      name: 'Anthony Morales',
      email: 'anthony.morales@gmail.com',
      phone: '0995847216',
      role: 'Científico de Datos',
      status: 'inactive',
    },
    {
      id: 5,
      name: 'Byron Escorza',
      email: 'byron.escorza@yahoo.com',
      phone: '0987432156',
      role: 'Investigador UX',
      status: 'favorite',
    },
    {
      id: 6,
      name: 'Erika Naula',
      email: 'erika.naula@gmail.com',
      phone: '0961273849',
      role: 'Ingeniera Backend',
      status: 'active',
    },
  ];

  selectedContact: Contact | null = null;

  trackById(_: number, contact: Contact): number {
    return contact.id;
  }

  onFavoriteToggled(contactId: number): void {
    this.contacts = this.contacts.map(contact =>
      contact.id === contactId
        ? { ...contact, status: contact.status === 'favorite' ? 'active' : 'favorite' }
        : contact,
    );

    if (this.selectedContact?.id === contactId) {
      this.selectedContact =
        this.contacts.find(contact => contact.id === contactId) ?? null;
    }
  }

  onViewDetail(contact: Contact): void {
    this.selectedContact = contact;
  }

  onCloseDetail(): void {
    this.selectedContact = null;
  }
}
