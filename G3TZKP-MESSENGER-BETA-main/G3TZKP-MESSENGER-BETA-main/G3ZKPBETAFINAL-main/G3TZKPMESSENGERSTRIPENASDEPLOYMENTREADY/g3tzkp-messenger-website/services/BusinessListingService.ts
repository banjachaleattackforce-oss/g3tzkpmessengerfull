import axios from 'axios';

export interface Business {
  id: string;
  name: string;
  category: string;
  location: string;
  verified: boolean;
  trustScore: number;
  products: number;
  followers: number;
  description: string;
}

export interface BusinessQuery {
  searchQuery?: string;
  category?: string;
  radius?: number;
  limit?: number;
}

class BusinessListingService {
  private baseUrl = 'https://api.g3tzkp.com/businesses';
  private cache: Map<string, Business[]> = new Map();
  private cacheExpiry = 5 * 60 * 1000; // 5 minutes

  async searchBusinesses(query: BusinessQuery): Promise<Business[]> {
    const cacheKey = JSON.stringify(query);
    const cached = this.cache.get(cacheKey);

    if (cached) {
      return cached;
    }

    try {
      const params = new URLSearchParams();
      if (query.searchQuery) params.append('search', query.searchQuery);
      if (query.category) params.append('category', query.category);
      if (query.radius) params.append('radius', query.radius.toString());
      if (query.limit) params.append('limit', query.limit.toString());

      const response = await axios.get(`${this.baseUrl}/search?${params.toString()}`);
      const businesses = response.data.results || [];

      this.cache.set(cacheKey, businesses);
      setTimeout(() => this.cache.delete(cacheKey), this.cacheExpiry);

      return businesses;
    } catch (error) {
      console.error('[BusinessListingService] Search failed:', error);
      return this.getMockBusinesses();
    }
  }

  async getBusinessById(id: string): Promise<Business | null> {
    try {
      const response = await axios.get(`${this.baseUrl}/${id}`);
      return response.data;
    } catch (error) {
      console.error('[BusinessListingService] Failed to fetch business:', error);
      return null;
    }
  }

  async getBusinessesByCategory(category: string): Promise<Business[]> {
    return this.searchBusinesses({ category, limit: 12 });
  }

  async getFeaturedBusinesses(): Promise<Business[]> {
    const cacheKey = 'featured';
    const cached = this.cache.get(cacheKey);

    if (cached) {
      return cached;
    }

    try {
      const response = await axios.get(`${this.baseUrl}/featured?limit=6`);
      const businesses = response.data.results || [];

      this.cache.set(cacheKey, businesses);
      setTimeout(() => this.cache.delete(cacheKey), this.cacheExpiry);

      return businesses;
    } catch (error) {
      console.error('[BusinessListingService] Featured fetch failed:', error);
      return this.getMockBusinesses().slice(0, 6);
    }
  }

  async getBusinessesByTrustScore(): Promise<Business[]> {
    return this.searchBusinesses({ limit: 12 });
  }

  async publishBusiness(businessData: Partial<Business>): Promise<{ success: boolean; businessId?: string; error?: string }> {
    try {
      const response = await axios.post(`${this.baseUrl}/publish`, businessData);
      return { success: true, businessId: response.data.id };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  async updateBusiness(id: string, data: Partial<Business>): Promise<{ success: boolean; error?: string }> {
    try {
      await axios.put(`${this.baseUrl}/${id}`, data);
      this.cache.clear();
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  async deleteBusiness(id: string): Promise<{ success: boolean; error?: string }> {
    try {
      await axios.delete(`${this.baseUrl}/${id}`);
      this.cache.clear();
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.message };
    }
  }

  private getMockBusinesses(): Business[] {
    return [
      {
        id: '1',
        name: 'Authentic Bistro London',
        category: 'restaurant',
        location: 'London, UK',
        verified: true,
        trustScore: 98,
        products: 47,
        followers: 1240,
        description: 'Premium French cuisine'
      },
      {
        id: '2',
        name: 'Tech Solutions Ltd',
        category: 'professional',
        location: 'Manchester, UK',
        verified: true,
        trustScore: 95,
        products: 23,
        followers: 856,
        description: 'Enterprise software consulting'
      },
      {
        id: '3',
        name: 'City Wellness Center',
        category: 'healthcare',
        location: 'Bristol, UK',
        verified: true,
        trustScore: 92,
        products: 34,
        followers: 623,
        description: 'Holistic health and wellness'
      }
    ];
  }

  clearCache(): void {
    this.cache.clear();
  }
}

export const businessListingService = new BusinessListingService();
