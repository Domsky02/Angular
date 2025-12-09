import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomService } from './random.service';

@Component({
  selector: 'app-random',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './random.html',
  styleUrl: './random.css'
})
export class RandomComponent {
  private randomService = inject(RandomService);

  @Input() max: number = 100;

  currentValue: number = 0;
  message: string = '';
  isLow: boolean = false;

  hasGenerated: boolean = false;

  generateNumber() {
    const val = this.randomService.getRandomNumber(this.max);

    this.currentValue = val;

    this.hasGenerated = true;

    const halfMax = 0.5 * this.max;

    if (val <= halfMax) {
      this.message = 'Mniejsza lub równa połowie zakresu';
      this.isLow = true;
    } else {
      this.message = 'Większa od połowy zakresu';
      this.isLow = false;
    }
  }
}
