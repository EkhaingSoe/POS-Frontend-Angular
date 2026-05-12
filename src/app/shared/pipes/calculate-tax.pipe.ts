import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'calculateTax'
})
export class CalculateTaxPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
