import { Directive, input, output } from '@angular/core';

@Directive({
  selector: '[appConfirmDelete]',
  host: {
    '(contextmenu)': 'onRightClick($event)',
  },
})
export class ConfirmDelete {
  readonly message = input('', { alias: 'appConfirmDelete' });

  readonly deleteConfirmed = output();

  protected onRightClick(event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();

    if (window.confirm("Do you want to delete this flight?")) {
      this.deleteConfirmed.emit();
    }
  }
}
