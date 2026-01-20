export type CloudProvider = 'aws' | 'azure' | 'google' | 'ibm' | 'oracle' | 'huawei' | 'alibaba';

export interface SidebarSubItem {
  name: string;
  path: string;
}

export interface SidebarCategory {
  name: string;
  icon: string;
  items: SidebarSubItem[];
}

export interface CloudService {
  name: string;
  ref: string | null;
  icon?: string | null;
}

export interface ProviderServices {
  provider: CloudProvider;
  services: CloudService[];
}

export interface ComparisonData {
  category: string;
  subcategory: string;
  services: Record<CloudProvider, CloudService[]>[];
}

export interface ComparisonViewModel {
  category: string;
  subcategory: string;
  providers: ProviderServices[];
}
