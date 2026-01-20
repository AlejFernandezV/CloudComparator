import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

// --- Definimos Interfaces para nuestros datos ---
// Esto nos da autocompletado y seguridad de tipos

export interface SidebarSubItem {
  name: string;
  path: string; // ej: "compute/virtual-server"
}

export interface SidebarCategory {
  name: string;
  icon: string;
  items: SidebarSubItem[];
}

export interface ComparisonService {
  name: string;
  ref: string;
  icon: string;
}

export interface ComparisonProvider {
  [providerName: string]: ComparisonService[]; // ej: { aws: [...] } o { azure: [...] }
}

export interface ComparisonData {
  category: string;
  subcategory: string;
  services: ComparisonProvider[]; // Este es el array [ {aws: [...]}, {azure: [...]} ]
}
// --- Fin de Interfaces ---

@Injectable({
  providedIn: 'root',
})
export class DataService {
  // La ruta base a tus datos generados
  private dataUrl = 'data'; // Asumiendo que están en 'src/assets'

  constructor(private http: HttpClient) {}

  /**
   * 1. LEE EL MENÚ DEL SIDEBAR
   * Obtiene la estructura del menú (un solo archivo JSON).
   */
  getSidebarMenu(): Observable<SidebarCategory[]> {
    return this.http.get<SidebarCategory[]>(`${this.dataUrl}/sidebar-menu.json`);
  }

  /**
   * 2. LEE LOS DATOS DE COMPARACIÓN
   * Obtiene los datos para una subcategoría específica.
   * @param routePath ej: "compute/virtual-server"
   */
  getComparisonData(routePath: string): Observable<ComparisonData> {
    // Construye la ruta al JSON específico
    // ej: assets/comparisons/compute/virtual-server.json
    return this.http.get<ComparisonData>(`${this.dataUrl}/comparisons/${routePath}.json`);
  }
}
