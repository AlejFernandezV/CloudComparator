import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { CloudProvider, ComparisonData, ComparisonViewModel, ProviderServices } from './models';

@Injectable({
  providedIn: 'root',
})
export class ComparisonService {
  private readonly basePath = '/data/comparisons';

  constructor(private http: HttpClient) {}

  getComparison(categorySlug: string, subcategorySlug: string): Observable<ComparisonViewModel> {
    const url = `${this.basePath}/${categorySlug}/${subcategorySlug}.json`;
    return this.http.get<ComparisonData>(url).pipe(map((payload) => this.toViewModel(payload)));
  }

  private toViewModel(data: ComparisonData): ComparisonViewModel {
    const providers: ProviderServices[] = [];

    data.services.forEach((entry) => {
      const providerKey = Object.keys(entry)[0] as CloudProvider;
      providers.push({
        provider: providerKey,
        services: entry[providerKey] ?? [],
      });
    });

    return {
      category: data.category,
      subcategory: data.subcategory,
      providers,
    };
  }
}
