import { Injectable } from '@nestjs/common';

export interface PricingRequest {
  propertyType: string;
  location: {
    city: string;
    state: string;
    country: string;
    coordinates?: {
      latitude: number;
      longitude: number;
    };
  };
  amenities: string[];
  bedrooms: number;
  bathrooms: number;
  squareFootage?: number;
  seasonality?: 'peak' | 'off-peak' | 'shoulder';
  checkInDate?: string;
  checkOutDate?: string;
}

export interface PricingResponse {
  suggestedPrice: number;
  priceRange: {
    min: number;
    max: number;
  };
  confidence: number;
  factors: PricingFactor[];
  marketAnalysis: {
    averageMarketPrice: number;
    competitivePosition: 'below' | 'at' | 'above';
    demandLevel: 'low' | 'medium' | 'high';
  };
}

export interface PricingFactor {
  name: string;
  impact: 'positive' | 'negative' | 'neutral';
  weight: number;
  description: string;
}

@Injectable()
export class PricingService {
  private readonly basePrices: Record<string, number> = {
    'apartment': 80,
    'house': 120,
    'condo': 90,
    'villa': 200,
    'cabin': 100,
    'loft': 110,
    'studio': 60,
    'townhouse': 130
  };

  private readonly locationMultipliers: Record<string, number> = {
    'new york': 2.5,
    'san francisco': 2.3,
    'los angeles': 1.8,
    'miami': 1.6,
    'chicago': 1.4,
    'boston': 1.5,
    'seattle': 1.7,
    'austin': 1.3,
    'denver': 1.2,
    'atlanta': 1.1
  };

  private readonly amenityValues: Record<string, number> = {
    'pool': 25,
    'hot_tub': 20,
    'gym': 15,
    'parking': 10,
    'wifi': 5,
    'kitchen': 15,
    'washer_dryer': 12,
    'air_conditioning': 18,
    'fireplace': 20,
    'balcony': 15,
    'ocean_view': 40,
    'mountain_view': 30,
    'city_view': 25,
    'pet_friendly': 10,
    'wheelchair_accessible': 8
  };

  async suggestPrice(request: PricingRequest): Promise<PricingResponse> {
    // Simulate AI processing delay
    await this.delay(800 + Math.random() * 1200);

    const factors: PricingFactor[] = [];
    let basePrice = this.getBasePrice(request.propertyType);
    
    // Apply location multiplier
    const locationMultiplier = this.getLocationMultiplier(request.location.city);
    basePrice *= locationMultiplier;
    
    if (locationMultiplier > 1.5) {
      factors.push({
        name: 'Prime Location',
        impact: 'positive',
        weight: 0.3,
        description: `High-demand area with ${Math.round((locationMultiplier - 1) * 100)}% premium`
      });
    }

    // Apply bedroom/bathroom adjustments
    const roomAdjustment = this.calculateRoomAdjustment(request.bedrooms, request.bathrooms);
    basePrice += roomAdjustment;
    
    if (roomAdjustment > 0) {
      factors.push({
        name: 'Room Configuration',
        impact: 'positive',
        weight: 0.2,
        description: `${request.bedrooms} bed, ${request.bathrooms} bath configuration`
      });
    }

    // Apply amenity bonuses
    const amenityBonus = this.calculateAmenityBonus(request.amenities);
    basePrice += amenityBonus;
    
    if (amenityBonus > 0) {
      factors.push({
        name: 'Premium Amenities',
        impact: 'positive',
        weight: 0.15,
        description: `${request.amenities.length} premium amenities included`
      });
    }

    // Apply seasonality adjustment
    const seasonalityMultiplier = this.getSeasonalityMultiplier(request.seasonality);
    basePrice *= seasonalityMultiplier;
    
    if (seasonalityMultiplier !== 1) {
      factors.push({
        name: 'Seasonal Demand',
        impact: seasonalityMultiplier > 1 ? 'positive' : 'negative',
        weight: 0.1,
        description: `${request.seasonality || 'standard'} season pricing`
      });
    }

    // Apply square footage adjustment if provided
    if (request.squareFootage) {
      const sizeAdjustment = this.calculateSizeAdjustment(request.squareFootage);
      basePrice += sizeAdjustment;
      
      if (Math.abs(sizeAdjustment) > 10) {
        factors.push({
          name: 'Property Size',
          impact: sizeAdjustment > 0 ? 'positive' : 'negative',
          weight: 0.1,
          description: `${request.squareFootage} sq ft property`
        });
      }
    }

    const suggestedPrice = Math.round(basePrice);
    const priceRange = {
      min: Math.round(suggestedPrice * 0.8),
      max: Math.round(suggestedPrice * 1.2)
    };

    const marketAnalysis = this.generateMarketAnalysis(suggestedPrice, request.location.city);
    const confidence = this.calculateConfidence(factors, request);

    return {
      suggestedPrice,
      priceRange,
      confidence,
      factors,
      marketAnalysis
    };
  }

  async analyzePriceHistory(propertyId: string): Promise<any> {
    // Simulate price history analysis
    await this.delay(600);
    
    const mockHistory = this.generateMockPriceHistory();
    
    return {
      propertyId,
      priceHistory: mockHistory,
      trends: {
        direction: 'increasing',
        averageChange: 5.2,
        volatility: 'low'
      },
      recommendations: [
        'Consider increasing price by 8-12% for peak season',
        'Current pricing is competitive with market average',
        'Strong booking history supports premium pricing'
      ]
    };
  }

  async compareMarketPrices(request: PricingRequest): Promise<any> {
    // Simulate market comparison
    await this.delay(1000);
    
    const basePrice = await this.suggestPrice(request);
    
    return {
      yourPrice: basePrice.suggestedPrice,
      marketComparison: {
        averagePrice: Math.round(basePrice.suggestedPrice * (0.9 + Math.random() * 0.2)),
        percentile: Math.round(60 + Math.random() * 30),
        competitorCount: Math.round(15 + Math.random() * 25)
      },
      recommendations: [
        'Your pricing is within optimal range',
        'Consider dynamic pricing for weekends',
        'Monitor competitor pricing weekly'
      ]
    };
  }

  private getBasePrice(propertyType: string): number {
    return this.basePrices[propertyType.toLowerCase()] || 100;
  }

  private getLocationMultiplier(city: string): number {
    return this.locationMultipliers[city.toLowerCase()] || 1.0;
  }

  private calculateRoomAdjustment(bedrooms: number, bathrooms: number): number {
    let adjustment = 0;
    
    // Bedroom adjustment
    if (bedrooms > 2) {
      adjustment += (bedrooms - 2) * 20;
    }
    
    // Bathroom adjustment
    if (bathrooms > 1) {
      adjustment += (bathrooms - 1) * 15;
    }
    
    return adjustment;
  }

  private calculateAmenityBonus(amenities: string[]): number {
    return amenities.reduce((total, amenity) => {
      return total + (this.amenityValues[amenity.toLowerCase()] || 0);
    }, 0);
  }

  private getSeasonalityMultiplier(seasonality?: string): number {
    switch (seasonality) {
      case 'peak':
        return 1.3;
      case 'off-peak':
        return 0.8;
      case 'shoulder':
        return 1.1;
      default:
        return 1.0;
    }
  }

  private calculateSizeAdjustment(squareFootage: number): number {
    // Adjust based on size relative to average (1200 sq ft)
    const averageSize = 1200;
    const sizeDifference = squareFootage - averageSize;
    return sizeDifference * 0.05; // $0.05 per sq ft difference
  }

  private generateMarketAnalysis(price: number, city: string): any {
    const averageMarketPrice = Math.round(price * (0.85 + Math.random() * 0.3));
    const ratio = price / averageMarketPrice;
    
    let competitivePosition: 'below' | 'at' | 'above';
    if (ratio < 0.95) competitivePosition = 'below';
    else if (ratio > 1.05) competitivePosition = 'above';
    else competitivePosition = 'at';
    
    const demandLevels = ['low', 'medium', 'high'] as const;
    const demandLevel = demandLevels[Math.floor(Math.random() * 3)];
    
    return {
      averageMarketPrice,
      competitivePosition,
      demandLevel
    };
  }

  private calculateConfidence(factors: PricingFactor[], request: PricingRequest): number {
    let confidence = 0.7;
    
    // More factors = higher confidence
    confidence += factors.length * 0.05;
    
    // Complete data = higher confidence
    if (request.squareFootage) confidence += 0.1;
    if (request.amenities.length > 3) confidence += 0.05;
    if (request.checkInDate && request.checkOutDate) confidence += 0.05;
    
    // Add some randomness
    confidence += (Math.random() - 0.5) * 0.1;
    
    return Math.max(0.6, Math.min(0.95, confidence));
  }

  private generateMockPriceHistory(): any[] {
    const history: any[] = [];
    const basePrice = 100 + Math.random() * 100;
    
    for (let i = 12; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      
      const seasonalVariation = Math.sin((date.getMonth() / 12) * 2 * Math.PI) * 20;
      const randomVariation = (Math.random() - 0.5) * 10;
      const price = Math.round(basePrice + seasonalVariation + randomVariation);
      
      history.push({
        date: date.toISOString().split('T')[0],
        price,
        occupancyRate: Math.round(60 + Math.random() * 35)
      });
    }
    
    return history;
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}