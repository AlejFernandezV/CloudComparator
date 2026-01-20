import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Importa los módulos de PrimeNG que usaremos
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';

@Component({
  selector: 'app-comparator-home',
  imports: [CommonModule, CardModule, DividerModule],
  templateUrl: './comparator-home.html',
  styleUrl: './comparator-home.css',
})
export class ComparatorHome {}
