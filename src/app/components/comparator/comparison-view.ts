import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import {
  Observable,
  Subject,
  catchError,
  combineLatest,
  debounceTime,
  filter,
  map,
  of,
  startWith,
  switchMap,
  takeUntil,
  tap,
} from 'rxjs';
import { CardModule } from 'primeng/card';
import { SelectModule } from 'primeng/select';
import { InputTextModule } from 'primeng/inputtext';
import { SkeletonModule } from 'primeng/skeleton';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ComparisonService } from '../../services/comparison.service';
import {
  CloudProvider,
  CloudService,
  ComparisonViewModel,
  ProviderServices,
} from '../../services/models';

interface ProviderOption {
  label: string;
  value: CloudProvider;
}

interface ProviderRow {
  provider: CloudProvider | string;
  name: string;
  ref: string | null;
  icon?: string | null;
}

@Component({
  selector: 'app-comparison-view',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SelectModule,
    InputTextModule,
    TableModule,
    CardModule,
    TagModule,
    SkeletonModule,
  ],
  templateUrl: './comparison-view.html',
  styleUrls: ['./comparison-view.css'],
})
export class ComparisonView implements OnInit, OnDestroy {
  loading = true;
  error?: string;

  providerControl = new FormControl<CloudProvider>('aws', { nonNullable: true });
  serviceControl = new FormControl<string | null>(null);
  searchControl = new FormControl('', { nonNullable: true });

  providerOptions: ProviderOption[] = [
    { label: 'AWS', value: 'aws' },
    { label: 'Azure', value: 'azure' },
    { label: 'Google Cloud', value: 'google' },
    { label: 'IBM Cloud', value: 'ibm' },
    { label: 'Oracle Cloud', value: 'oracle' },
    { label: 'Huawei Cloud', value: 'huawei' },
    { label: 'Alibaba', value: 'alibaba' },
  ];

  private destroy$ = new Subject<void>();

  private comparison$!: Observable<ComparisonViewModel>;
  viewModel$!: Observable<{
    category: string;
    subcategory: string;
    providerServices: ProviderServices[];
    selectedProvider: CloudProvider;
    servicesForProvider: CloudService[];
    selectedService: CloudService | null;
    otherProviders: ProviderRow[];
  }>;

  readonly providerLabels: Record<CloudProvider, string> = {
    aws: 'AWS',
    azure: 'Azure',
    google: 'Google Cloud',
    ibm: 'IBM Cloud',
    oracle: 'Oracle Cloud',
    huawei: 'Huawei Cloud',
    alibaba: 'Alibaba',
  };

  readonly providerLogos: Record<CloudProvider, string | undefined> = {
    aws: '/logos/aws.webp',
    azure: '/logos/azure.webp',
    google: '/logos/gcp.webp',
    ibm: '/logos/ibm.webp',
    oracle: '/logos/oracle.webp',
    huawei: '/logos/huawei-cloud.webp',
    alibaba: '/logos/alibaba.webp',
  };

  constructor(private route: ActivatedRoute, private comparisonService: ComparisonService) {}

  ngOnInit(): void {
    this.setupComparisonStream();
    this.setupViewModel();
    this.syncDefaultsOnProviderChange();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  trackByProvider = (_: number, row: ProviderRow) => row.provider + row.name;

  getProviderLogo(provider: CloudProvider | string): string | undefined {
    return this.providerLogos[provider as CloudProvider];
  }

  getProviderLabel(provider: CloudProvider | string): string {
    return this.providerLabels[provider as CloudProvider] || provider;
  }

  private setupComparisonStream(): void {
    this.comparison$ = this.route.paramMap.pipe(
      tap(() => {
        this.loading = true;
        this.error = undefined;
      }),
      switchMap((params) => {
        const categorySlug = params.get('categorySlug') ?? '';
        const subcategorySlug = params.get('subcategorySlug') ?? '';
        return this.comparisonService.getComparison(categorySlug, subcategorySlug).pipe(
          tap(() => (this.loading = false)),
          catchError(() => {
            this.error = 'No pudimos cargar los datos de la comparación.';
            this.loading = false;
            return of(null);
          })
        );
      }),
      filter((data): data is ComparisonViewModel => Boolean(data)),
      tap((data) => this.ensureDefaults(data))
    );
  }

  private setupViewModel(): void {
    this.viewModel$ = combineLatest([
      this.comparison$,
      this.providerControl.valueChanges.pipe(startWith(this.providerControl.value)),
      this.serviceControl.valueChanges.pipe(startWith(this.serviceControl.value)),
      this.searchControl.valueChanges.pipe(startWith(this.searchControl.value), debounceTime(250)),
    ]).pipe(
      map(([data, selectedProvider, selectedServiceName, searchTerm]) => {
        const availableProviders = data.providers.map((p) => p.provider);
        const providerToUse =
          availableProviders.includes(selectedProvider) && selectedProvider
            ? selectedProvider
            : availableProviders[0];
        const servicesForProvider = this.getServicesForProvider(providerToUse, data.providers);
        const filteredServices = this.filterServices(servicesForProvider, searchTerm);
        const activeServiceName = selectedServiceName || filteredServices[0]?.name || null;
        const selectedService =
          filteredServices.find((svc) => svc.name === activeServiceName) ||
          filteredServices[0] ||
          null;

        const otherProviders = data.providers
          .filter((p) => p.provider !== providerToUse)
          .flatMap((p) =>
            this.filterServices(p.services, searchTerm).map<ProviderRow>((svc) => ({
              provider: p.provider,
              name: svc.name || 'No disponible',
              ref: svc.ref ?? null,
              icon: svc.icon ?? this.providerLogos[p.provider] ?? null,
            }))
          );

        return {
          category: data.category,
          subcategory: data.subcategory,
          providerServices: data.providers,
          selectedProvider: providerToUse,
          servicesForProvider: filteredServices,
          selectedService,
          otherProviders,
        };
      })
    );
  }

  private syncDefaultsOnProviderChange(): void {
    combineLatest([
      this.providerControl.valueChanges.pipe(startWith(this.providerControl.value)),
      this.comparison$,
    ])
      .pipe(
        takeUntil(this.destroy$),
        tap(([provider, data]) => {
          const services = this.getServicesForProvider(provider, data.providers);
          const nextService = services[0]?.name ?? null;
          this.serviceControl.setValue(nextService, { emitEvent: true });
        })
      )
      .subscribe();
  }

  private getServicesForProvider(
    provider: CloudProvider,
    providers: ProviderServices[]
  ): CloudService[] {
    const match = providers.find((p) => p.provider === provider);
    return match?.services ?? [];
  }

  private filterServices(services: CloudService[], term: string): CloudService[] {
    if (!term) {
      return services;
    }
    const lowered = term.toLowerCase();
    return services.filter((svc) => (svc.name || '').toLowerCase().includes(lowered));
  }

  private ensureDefaults(data: ComparisonViewModel): void {
    const providerFromData = data.providers[0]?.provider;
    if (
      providerFromData &&
      !data.providers.find((p) => p.provider === this.providerControl.value)
    ) {
      this.providerControl.setValue(providerFromData);
    }

    const services = this.getServicesForProvider(this.providerControl.value, data.providers);
    if (!this.serviceControl.value && services.length > 0) {
      this.serviceControl.setValue(services[0].name);
    }
  }
}
