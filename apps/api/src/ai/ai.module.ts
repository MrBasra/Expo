import { Module } from '@nestjs/common';
import { TranslationService } from './translation.service';
import { PricingService } from './pricing.service';
import { FraudDetectionService } from './fraud-detection.service';
import { AiController } from './ai.controller';

@Module({
  controllers: [AiController],
  providers: [
    TranslationService,
    PricingService,
    FraudDetectionService,
  ],
  exports: [
    TranslationService,
    PricingService,
    FraudDetectionService,
  ],
})
export class AiModule {}