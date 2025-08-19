import { Injectable } from "@nestjs/common";
import { Listing } from "../common/entities/listing.entity";

@Injectable()
export class ListingsService {
  async getPublicListings(): Promise<any[]> {
    // Return mock listings with geo-coordinates
    const mockListings = [
      {
        id: "1",
        title: "Modern Downtown Apartment",
        description: "Beautiful 2-bedroom apartment in the heart of downtown with city views.",
        price: 2500.0,
        category: "Apartment",
        address: "123 Main Street",
        city: "New York",
        state: "NY",
        zipCode: "10001",
        country: "USA",
        latitude: 40.7589,
        longitude: -73.9851,
        imageUrl: "https://example.com/apartment1.jpg",
        status: "active",
        isPublic: true,
        createdAt: new Date("2024-01-15"),
        updatedAt: new Date("2024-01-15"),
      },
      {
        id: "2",
        title: "Cozy Studio Near Central Park",
        description: "Charming studio apartment just steps away from Central Park.",
        price: 1800.0,
        category: "Studio",
        address: "456 Park Avenue",
        city: "New York",
        state: "NY",
        zipCode: "10065",
        country: "USA",
        latitude: 40.7614,
        longitude: -73.9776,
        imageUrl: "https://example.com/studio1.jpg",
        status: "active",
        isPublic: true,
        createdAt: new Date("2024-01-16"),
        updatedAt: new Date("2024-01-16"),
      },
      {
        id: "3",
        title: "Spacious Brooklyn Loft",
        description: "Industrial-style loft with high ceilings and exposed brick walls.",
        price: 3200.0,
        category: "Loft",
        address: "789 Brooklyn Heights Promenade",
        city: "Brooklyn",
        state: "NY",
        zipCode: "11201",
        country: "USA",
        latitude: 40.6962,
        longitude: -73.9969,
        imageUrl: "https://example.com/loft1.jpg",
        status: "active",
        isPublic: true,
        createdAt: new Date("2024-01-17"),
        updatedAt: new Date("2024-01-17"),
      },
      {
        id: "4",
        title: "Luxury Penthouse with Terrace",
        description: "Stunning penthouse with private terrace and panoramic city views.",
        price: 8500.0,
        category: "Penthouse",
        address: "321 Fifth Avenue",
        city: "New York",
        state: "NY",
        zipCode: "10016",
        country: "USA",
        latitude: 40.7505,
        longitude: -73.9934,
        imageUrl: "https://example.com/penthouse1.jpg",
        status: "active",
        isPublic: true,
        createdAt: new Date("2024-01-18"),
        updatedAt: new Date("2024-01-18"),
      },
      {
        id: "5",
        title: "Charming West Village Townhouse",
        description: "Historic townhouse in the heart of West Village with garden.",
        price: 6500.0,
        category: "Townhouse",
        address: "654 Bleecker Street",
        city: "New York",
        state: "NY",
        zipCode: "10014",
        country: "USA",
        latitude: 40.7353,
        longitude: -74.0037,
        imageUrl: "https://example.com/townhouse1.jpg",
        status: "active",
        isPublic: true,
        createdAt: new Date("2024-01-19"),
        updatedAt: new Date("2024-01-19"),
      },
      {
        id: "6",
        title: "Modern Queens Condo",
        description: "Contemporary condo with amenities and easy subway access.",
        price: 2200.0,
        category: "Condo",
        address: "987 Northern Boulevard",
        city: "Queens",
        state: "NY",
        zipCode: "11101",
        country: "USA",
        latitude: 40.7505,
        longitude: -73.9426,
        imageUrl: "https://example.com/condo1.jpg",
        status: "active",
        isPublic: true,
        createdAt: new Date("2024-01-20"),
        updatedAt: new Date("2024-01-20"),
      },
    ];

    return mockListings;
  }

  // Database methods temporarily disabled for testing
  async findAll(): Promise<any[]> {
    return this.getPublicListings();
  }

  async findById(id: string): Promise<any | null> {
    const listings = await this.getPublicListings();
    return listings.find((listing) => listing.id === id) || null;
  }

  async create(listingData: any): Promise<any> {
    // Mock create - returns the data with a generated ID
    return {
      id: Math.random().toString(36).substr(2, 9),
      ...listingData,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
  }
}
