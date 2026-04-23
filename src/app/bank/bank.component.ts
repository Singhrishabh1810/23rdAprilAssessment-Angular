import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RecordTableComponent } from '../record-table/record-table.component';

@Component({
  selector: 'app-bank',
  standalone: true,
  imports: [FormsModule,CommonModule,RecordTableComponent],
  templateUrl: './bank.component.html',
  styleUrl: './bank.component.css'
})
export class BankComponent {

}
