import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

import { Header } from '../header/header';
import { Sidebar } from '../sidebar/sidebar';
import { Footer } from '../footer/footer';

@Component({
  selector: 'app-comparator',
  imports: [CommonModule, RouterOutlet, Header, Sidebar, Footer],
  templateUrl: './comparator.html',
  styleUrl: './comparator.css',
})
export class Comparator {}
