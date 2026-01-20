import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SidebarCategory } from './models';

@Injectable({
  providedIn: 'root',
})
export class SidebarService {
  private readonly baseUrl = '/data/sidebar-menu.json';

  constructor(private http: HttpClient) {}

  getSidebarMenu(): Observable<SidebarCategory[]> {
    return this.http.get<SidebarCategory[]>(this.baseUrl);
  }
}
