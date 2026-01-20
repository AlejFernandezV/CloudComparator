import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable, map, switchMap } from 'rxjs';
import { CardModule } from 'primeng/card';
import { SidebarService } from '../../services/sidebar.service';
import { SidebarCategory } from '../../services/models';

@Component({
  selector: 'app-category-page',
  imports: [CommonModule, RouterLink, CardModule],
  templateUrl: './category-page.html',
  styleUrl: './category-page.css',
})
export class CategoryPage implements OnInit {
  data$!: Observable<{ category: SidebarCategory | undefined; description: string }>;

  constructor(private route: ActivatedRoute, private sidebarService: SidebarService) {}

  ngOnInit(): void {
    this.data$ = this.route.paramMap.pipe(
      switchMap((params) => {
        const categorySlug = params.get('categorySlug');

        return this.sidebarService.getSidebarMenu().pipe(
          map((categories) => {
            const foundCategory = categories.find((cat) => this.getCategorySlugFromItem(cat) === categorySlug);
            const description = this.getDescription(categorySlug);

            return { category: foundCategory, description };
          })
        );
      })
    );
  }

  private getCategorySlugFromItem(category: SidebarCategory): string | null {
    if (!category.items || category.items.length === 0) {
      return null;
    }
    return category.items[0].path.split('/')[0];
  }

  private getDescription(slug: string | null): string {
    const descriptions: Record<string, string> = {
      compute:
        'Servicios de cómputo en la nube que proporcionan capacidad de procesamiento escalable. Desde máquinas virtuales hasta contenedores y serverless.',
      storage:
        'Soluciones de almacenamiento de datos duraderas, escalables y seguras para objetos, archivos, bloques y copias de seguridad.',
      database:
        'Servicios de bases de datos administradas, tanto relacionales (SQL) como NoSQL, diseñadas para alta disponibilidad y rendimiento.',
      networking:
        'Conecta de forma segura tu infraestructura y servicios en la nube con una red global, privada y de baja latencia.',
      'security-identity-compliance':
        'Protege tus datos y aplicaciones con herramientas de gestión de identidad, detección de amenazas y cumplimiento normativo.',
    };
    return descriptions[slug || ''] || 'Explora los servicios disponibles para esta categoría.';
  }
}
