import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ContactsService } from '../../services/contacts.service';

@Component({
  selector: 'app-contact-detail',
  standalone: true,
  imports: [],
  templateUrl: './contact-detail.component.html',
  styleUrl: './contact-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactDetailComponent {
  private readonly contactsService = inject(ContactsService);

  readonly contact = this.contactsService.selectedContact;

  readonly initials = computed(() => {
    const current = this.contact();
    if (!current) {
      return '';
    }
    return current.name
      .split(' ')
      .filter(Boolean)
      .map(part => part.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  });

  close(): void {
    this.contactsService.clearSelection();
  }
}
