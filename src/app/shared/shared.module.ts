import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ModalComponent } from './components/modal/modal.component';
import { AlertComponent } from './components/alert/alert.component';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { HasRoleDirective } from './directives/has-role.directive';
import { ClickOutsideDirective } from './directives/click-outside.directive';
import { FormatNumberDirective } from './directives/format-number.directive';
import { CurrencyFormatPipe } from './pipes/currency-format.pipe';
import { DateFormatPipe } from './pipes/date-format.pipe';
import { TruncateTextPipe } from './pipes/truncate-text.pipe';
import { CalculateTaxPipe } from './pipes/calculate-tax.pipe';



@NgModule({
  declarations: [
    ModalComponent,
    AlertComponent,
    LoadingSpinnerComponent,
    ConfirmDialogComponent,
    SearchBarComponent,
    HasRoleDirective,
    ClickOutsideDirective,
    FormatNumberDirective,
    CurrencyFormatPipe,
    DateFormatPipe,
    TruncateTextPipe,
    CalculateTaxPipe
  ],
  imports: [
    CommonModule
  ]
})
export class SharedModule { }
