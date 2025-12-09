import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './list.html',
  styleUrl: './list.css'
})
export class ListComponent {
  newItem: string = '';
  items: string[] = [];

  addItem() {
    if (this.newItem.trim().length > 0) {
      this.items.push(this.newItem);
      this.newItem = '';
    }
  }

  deleteItem(index: number) {
    this.items.splice(index, 1);
  }
}
