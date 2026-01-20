import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Observable, map } from 'rxjs';
import { PanelMenuModule } from 'primeng/panelmenu';
import { MenuItem } from 'primeng/api';
import { SidebarService } from '../../services/sidebar.service';
import { SidebarCategory } from '../../services/models';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, PanelMenuModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar implements OnInit {
  menuItems$!: Observable<MenuItem[]>;

  constructor(private sidebarService: SidebarService) {}

  ngOnInit(): void {
    this.menuItems$ = this.sidebarService.getSidebarMenu().pipe(
      map((categories) => this.mapToMenuItems(categories))
    );
  }

  private mapToMenuItems(categories: SidebarCategory[]): MenuItem[] {
    return categories.map((category) => ({
      label: category.name,
      icon: category.icon,
      items:
        category.items?.map((item) => ({
          label: item.name,
          routerLink: ['/comparator', ...item.path.split('/')],
        })) ?? [],
    }));
  }
}
