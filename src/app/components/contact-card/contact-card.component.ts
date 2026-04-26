import { NgClass } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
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
  readonly contact = input.required<Contact>();
  readonly favoriteToggled = output<string>();
  readonly viewDetail = output<Contact>();

  readonly initials = computed(() =>
    this.contact()
      .name.split(' ')
      .filter(Boolean)
      .map(part => part.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase(),
  );

  readonly isFavorite = computed(() => this.contact().status === 'favorite');

  readonly statusLabel = computed(() => {
    switch (this.contact().status) {
      case 'active':
        return 'Activo';
      case 'inactive':
        return 'Inactivo';
      case 'favorite':
        return 'Favorito';
    }
  });

  toggleFavorite(): void {
    this.favoriteToggled.emit(this.contact().id);
  }

  openDetail(): void {
    this.viewDetail.emit(this.contact());
  }
}
