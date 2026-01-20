import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Importa los módulos de PrimeNG que usaremos
import { ButtonModule } from 'primeng/button';
import { ToolbarModule } from 'primeng/toolbar';
import { CardModule } from 'primeng/card';
import { ChipModule } from 'primeng/chip';
import { DividerModule } from 'primeng/divider';

@Component({
  selector: 'app-landing',
  imports: [CommonModule, ButtonModule, ToolbarModule, CardModule, ChipModule, DividerModule],
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class Landing {
  currentYear = new Date().getFullYear();
  goToComparator() {
    window.location.href = '/comparator';
  }
}
