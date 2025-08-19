import { Injectable } from '@nestjs/common';

export interface TranslationRequest {
  text: string;
  targetLanguage: string;
  sourceLanguage?: string;
}

export interface TranslationResponse {
  originalText: string;
  translatedText: string;
  sourceLanguage: string;
  targetLanguage: string;
  confidence: number;
}

@Injectable()
export class TranslationService {
  private readonly supportedLanguages = [
    'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'ja', 'ko', 'zh', 'ar'
  ];

  private readonly mockTranslations: Record<string, Record<string, string>> = {
    en: {
      es: 'Texto traducido al español',
      fr: 'Texte traduit en français',
      de: 'Ins Deutsche übersetzter Text',
      it: 'Testo tradotto in italiano',
      pt: 'Texto traduzido para português',
      ru: 'Текст переведен на русский',
      ja: '日本語に翻訳されたテキスト',
      ko: '한국어로 번역된 텍스트',
      zh: '翻译成中文的文本',
      ar: 'النص المترجم إلى العربية'
    },
    es: {
      en: 'Text translated to English',
      fr: 'Texte traduit en français',
      de: 'Ins Deutsche übersetzter Text'
    },
    fr: {
      en: 'Text translated to English',
      es: 'Texto traducido al español',
      de: 'Ins Deutsche übersetzter Text'
    }
  };

  async translateText(request: TranslationRequest): Promise<TranslationResponse> {
    // Simulate API delay
    await this.delay(500 + Math.random() * 1000);

    const { text, targetLanguage, sourceLanguage = 'auto' } = request;

    // Validate target language
    if (!this.supportedLanguages.includes(targetLanguage)) {
      throw new Error(`Unsupported target language: ${targetLanguage}`);
    }

    // Auto-detect source language (placeholder logic)
    const detectedSourceLanguage = sourceLanguage === 'auto' 
      ? this.detectLanguage(text) 
      : sourceLanguage;

    // Get mock translation
    const translatedText = this.getMockTranslation(
      text, 
      detectedSourceLanguage, 
      targetLanguage
    );

    // Calculate mock confidence score
    const confidence = this.calculateConfidence(text, detectedSourceLanguage, targetLanguage);

    return {
      originalText: text,
      translatedText,
      sourceLanguage: detectedSourceLanguage,
      targetLanguage,
      confidence
    };
  }

  async translateBatch(requests: TranslationRequest[]): Promise<TranslationResponse[]> {
    // Process translations in parallel with some delay
    const translations = await Promise.all(
      requests.map(request => this.translateText(request))
    );

    return translations;
  }

  getSupportedLanguages(): string[] {
    return [...this.supportedLanguages];
  }

  private detectLanguage(text: string): string {
    // Placeholder language detection logic
    const textLower = text.toLowerCase();
    
    if (textLower.includes('hola') || textLower.includes('gracias')) {
      return 'es';
    }
    if (textLower.includes('bonjour') || textLower.includes('merci')) {
      return 'fr';
    }
    if (textLower.includes('guten') || textLower.includes('danke')) {
      return 'de';
    }
    if (textLower.includes('ciao') || textLower.includes('grazie')) {
      return 'it';
    }
    if (textLower.includes('olá') || textLower.includes('obrigado')) {
      return 'pt';
    }
    
    // Default to English
    return 'en';
  }

  private getMockTranslation(
    text: string, 
    sourceLanguage: string, 
    targetLanguage: string
  ): string {
    // If same language, return original text
    if (sourceLanguage === targetLanguage) {
      return text;
    }

    // Use mock translations if available
    const sourceMocks = this.mockTranslations[sourceLanguage];
    if (sourceMocks && sourceMocks[targetLanguage]) {
      return `${sourceMocks[targetLanguage]} ("${text}")`;
    }

    // Fallback mock translation
    return `[TRANSLATED TO ${targetLanguage.toUpperCase()}] ${text}`;
  }

  private calculateConfidence(
    text: string, 
    sourceLanguage: string, 
    targetLanguage: string
  ): number {
    // Mock confidence calculation based on text length and language pair
    let confidence = 0.8;
    
    // Longer texts get slightly higher confidence
    if (text.length > 100) {
      confidence += 0.1;
    }
    
    // Common language pairs get higher confidence
    const commonPairs = ['en-es', 'en-fr', 'es-en', 'fr-en'];
    const languagePair = `${sourceLanguage}-${targetLanguage}`;
    if (commonPairs.includes(languagePair)) {
      confidence += 0.05;
    }
    
    // Add some randomness
    confidence += (Math.random() - 0.5) * 0.1;
    
    // Ensure confidence is between 0.5 and 0.99
    return Math.max(0.5, Math.min(0.99, confidence));
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}