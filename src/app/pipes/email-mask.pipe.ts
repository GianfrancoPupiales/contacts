import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'emailMask',
  standalone: true,
})
export class EmailMaskPipe implements PipeTransform {
  transform(email: string | null | undefined): string {
    if (!email || !email.includes('@')) {
      return email ?? '';
    }

    const [user, domain] = email.split('@');
    const visibleStart = user.slice(0, 2);
    const visibleEnd = user.length > 4 ? user.slice(-1) : '';
    const maskedLength = Math.max(user.length - visibleStart.length - visibleEnd.length, 3);
    const masked = '•'.repeat(maskedLength);

    return `${visibleStart}${masked}${visibleEnd}@${domain}`;
  }
}
