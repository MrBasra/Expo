import { Controller, Get, Post, Body, Query } from '@nestjs/common';
import { TranslationService } from './translation.service';
import { PricingService } from './pricing.service';
import { FraudDetectionService } from './fraud-detection.service';
import type { TranslationRequest } from './translation.service';
import type { PricingRequest } from './pricing.service';
import type { FraudDetectionRequest } from './fraud-detection.service';

@Controller('ai')
export class AiController {
  constructor(
    private readonly translationService: TranslationService,
    private readonly pricingService: PricingService,
    private readonly fraudDetectionService: FraudDetectionService,
  ) {}

  @Get('translation/languages')
  async getSupportedLanguages() {
    return this.translationService.getSupportedLanguages();
  }

  @Post('translation/translate')
  async translateText(@Body() request: TranslationRequest) {
    return this.translationService.translateText(request);
  }

  @Post('translation/batch')
  async translateBatch(@Body() request: { texts: string[]; targetLanguage: string; sourceLanguage?: string }) {
    const translationRequests: TranslationRequest[] = request.texts.map(text => ({
      text,
      targetLanguage: request.targetLanguage,
      sourceLanguage: request.sourceLanguage,
    }));
    return this.translationService.translateBatch(translationRequests);
  }

  @Post('pricing/suggest')
  async suggestPrice(@Body() request: PricingRequest) {
    return this.pricingService.suggestPrice(request);
  }

  @Get('pricing/history')
  async analyzePriceHistory(
    @Query('propertyId') propertyId: string,
  ) {
    return this.pricingService.analyzePriceHistory(propertyId);
  }

  @Post('pricing/compare')
  async compareMarketPrices(@Body() request: PricingRequest) {
    return this.pricingService.compareMarketPrices(request);
  }

  @Post('fraud/detect')
  async detectFraud(@Body() request: FraudDetectionRequest) {
    return this.fraudDetectionService.detectFraud(request);
  }

  @Post('fraud/batch')
  async batchDetectFraud(@Body() request: { requests: FraudDetectionRequest[] }) {
    return this.fraudDetectionService.batchDetectFraud(request.requests);
  }

  @Get('fraud/profile/:userId')
  async getUserRiskProfile(@Query('userId') userId: string) {
    return this.fraudDetectionService.getUserRiskProfile(userId);
  }

  @Get('test')
  async testAllServices() {
    // Test Translation Service
    const translationTest = await this.translationService.translateText({
      text: 'Hello, world!',
      targetLanguage: 'es',
      sourceLanguage: 'en',
    });

    // Test Pricing Service
    const pricingTest = await this.pricingService.suggestPrice({
      location: {
        city: 'New York',
        state: 'NY',
        country: 'USA',
        coordinates: { latitude: 40.7128, longitude: -74.0060 }
      },
      propertyType: 'apartment',
      bedrooms: 2,
      bathrooms: 1,
      squareFootage: 800,
      amenities: ['wifi', 'parking'],
      checkInDate: new Date().toISOString().split('T')[0],
      checkOutDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0], // 7 days later
    });

    // Test Fraud Detection Service
    const fraudTest = await this.fraudDetectionService.detectFraud({
      userId: 'test-user-123',
      userEmail: 'test@example.com',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      transactionAmount: 250,
      paymentMethod: 'credit_card',
      accountAge: 30,
      previousBookings: 2,
    });

    return {
      message: 'All AI services tested successfully',
      results: {
        translation: translationTest,
        pricing: pricingTest,
        fraudDetection: fraudTest,
      },
      timestamp: new Date().toISOString(),
    };
  }
}