import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { Contact } from '../../models/contact.model';
import { EmailMaskPipe } from '../../pipes/email-mask.pipe';

@Component({
  selector: 'app-contact-card',
  standalone: true,
  imports: [NgClass, EmailMaskPipe],
  templateUrl: './contact-card.component.html',
  styleUrl: './contact-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactCardComponent {
  @Input({ required: true }) contact!: Contact;
  @Output() favoriteToggled = new EventEmitter<number>();
  @Output() viewDetail = new EventEmitter<Contact>();

  get initials(): string {
    return this.contact.name
      .split(' ')
      .filter(Boolean)
      .map(part => part.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  get isFavorite(): boolean {
    return this.contact.status === 'favorite';
  }

  get statusLabel(): string {
    switch (this.contact.status) {
      case 'active':
        return 'Activo';
      case 'inactive':
        return 'Inactivo';
      case 'favorite':
        return 'Favorito';
    }
  }

  toggleFavorite(): void {
    this.favoriteToggled.emit(this.contact.id);
  }

  openDetail(): void {
    this.viewDetail.emit(this.contact);
  }
}
