const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  imageUrl: string;
  status: string;
  isPublic: boolean;
  ownerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

class ApiService {
  private async fetchWithErrorHandling<T>(url: string, options?: RequestInit): Promise<T> {
    try {
      const response = await fetch(url, {
        headers: {
          "Content-Type": "application/json",
          ...options?.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error("API request failed:", error);
      throw error;
    }
  }

  async getPublicListings(): Promise<Listing[]> {
    const response = await this.fetchWithErrorHandling<ApiResponse<Listing[]>>(
      `${API_BASE_URL}/listings/public`
    );
    return response.data;
  }

  async getListingById(id: string): Promise<Listing | null> {
    try {
      const response = await this.fetchWithErrorHandling<ApiResponse<Listing>>(
        `${API_BASE_URL}/listings/${id}`
      );
      return response.data;
    } catch (error) {
      console.error(`Failed to fetch listing ${id}:`, error);
      return null;
    }
  }

  async searchListings(query?: string, category?: string): Promise<Listing[]> {
    const params = new URLSearchParams();
    if (query) params.append("q", query);
    if (category) params.append("category", category);

    const url = `${API_BASE_URL}/listings${params.toString() ? `?${params.toString()}` : ""}`;

    try {
      const response = await this.fetchWithErrorHandling<ApiResponse<Listing[]>>(url);
      return response.data;
    } catch (error) {
      console.error("Failed to search listings:", error);
      // Fallback to public listings if search fails
      return this.getPublicListings();
    }
  }
}

export const apiService = new ApiService();
export default apiService;
