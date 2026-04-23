import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { txns } from '../bank';

@Component({
  selector: 'app-record-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './record-table.component.html',
  styleUrl: './record-table.component.css'
})
export class RecordTableComponent implements OnInit {
  allTransactions: any[] = [];
  displayedTransactions: any[] = [];
  selectedDate: string = '';

  getTransactions(): any[] {
    return txns;
  }

  ngOnInit(): void {
    this.allTransactions = this.getTransactions();
    this.displayedTransactions = [...this.allTransactions];
  }

  filterByDate(): void {
    if (!this.selectedDate) return;
    this.displayedTransactions = this.allTransactions.filter(
      t => t.date === this.selectedDate
    );
  }

  sortByAmount(): void {
    this.displayedTransactions = [...this.displayedTransactions]
      .sort((a, b) => a.amount - b.amount);
  }
}
