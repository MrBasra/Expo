import { Injectable } from '@nestjs/common';

export interface FraudDetectionRequest {
  userId: string;
  userEmail: string;
  ipAddress: string;
  userAgent?: string;
  transactionAmount?: number;
  paymentMethod?: string;
  billingAddress?: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  accountAge?: number; // days since account creation
  previousBookings?: number;
  deviceFingerprint?: string;
}

export interface FraudDetectionResponse {
  isFraudulent: boolean;
  riskScore: number; // 0-100, higher = more risky
  confidence: number; // 0-1, confidence in the assessment
  riskFactors: RiskFactor[];
  recommendation: 'approve' | 'review' | 'decline';
  reasonCode?: string;
}

export interface RiskFactor {
  name: string;
  severity: 'low' | 'medium' | 'high';
  score: number;
  description: string;
}

@Injectable()
export class FraudDetectionService {
  private readonly suspiciousEmails = [
    'tempmail.com',
    '10minutemail.com',
    'guerrillamail.com',
    'mailinator.com'
  ];

  private readonly highRiskCountries = [
    'XX', 'YY', 'ZZ' // Placeholder country codes
  ];

  private readonly suspiciousUserAgents = [
    'bot',
    'crawler',
    'scraper',
    'automated'
  ];

  async detectFraud(request: FraudDetectionRequest): Promise<FraudDetectionResponse> {
    // Simulate AI processing delay
    await this.delay(300 + Math.random() * 700);

    const riskFactors: RiskFactor[] = [];
    let riskScore = 0;

    // Check email domain
    const emailRisk = this.checkEmailRisk(request.userEmail);
    if (emailRisk.score > 0) {
      riskFactors.push(emailRisk);
      riskScore += emailRisk.score;
    }

    // Check IP address patterns
    const ipRisk = this.checkIpRisk(request.ipAddress);
    if (ipRisk.score > 0) {
      riskFactors.push(ipRisk);
      riskScore += ipRisk.score;
    }

    // Check user agent
    if (request.userAgent) {
      const userAgentRisk = this.checkUserAgentRisk(request.userAgent);
      if (userAgentRisk.score > 0) {
        riskFactors.push(userAgentRisk);
        riskScore += userAgentRisk.score;
      }
    }

    // Check transaction amount
    if (request.transactionAmount) {
      const amountRisk = this.checkTransactionAmountRisk(request.transactionAmount);
      if (amountRisk.score > 0) {
        riskFactors.push(amountRisk);
        riskScore += amountRisk.score;
      }
    }

    // Check account age
    if (request.accountAge !== undefined) {
      const accountRisk = this.checkAccountAgeRisk(request.accountAge);
      if (accountRisk.score > 0) {
        riskFactors.push(accountRisk);
        riskScore += accountRisk.score;
      }
    }

    // Check billing address
    if (request.billingAddress) {
      const addressRisk = this.checkBillingAddressRisk(request.billingAddress);
      if (addressRisk.score > 0) {
        riskFactors.push(addressRisk);
        riskScore += addressRisk.score;
      }
    }

    // Check user history
    const historyRisk = this.checkUserHistoryRisk(
      request.previousBookings || 0,
      request.accountAge || 0
    );
    if (historyRisk.score > 0) {
      riskFactors.push(historyRisk);
      riskScore += historyRisk.score;
    }

    // Normalize risk score to 0-100
    riskScore = Math.min(100, riskScore);

    // Determine if fraudulent
    const isFraudulent = riskScore >= 70;
    
    // Calculate confidence
    const confidence = this.calculateConfidence(riskFactors, request);

    // Determine recommendation
    const recommendation = this.getRecommendation(riskScore, confidence);

    // Generate reason code
    const reasonCode = this.generateReasonCode(riskFactors, isFraudulent);

    return {
      isFraudulent,
      riskScore,
      confidence,
      riskFactors,
      recommendation,
      reasonCode
    };
  }

  async batchDetectFraud(requests: FraudDetectionRequest[]): Promise<FraudDetectionResponse[]> {
    // Process fraud detection in parallel
    const results = await Promise.all(
      requests.map(request => this.detectFraud(request))
    );

    return results;
  }

  async getUserRiskProfile(userId: string): Promise<any> {
    // Simulate user risk profile analysis
    await this.delay(400);

    return {
      userId,
      overallRiskLevel: 'low',
      riskScore: Math.round(10 + Math.random() * 30),
      accountFlags: [],
      transactionHistory: {
        totalTransactions: Math.round(5 + Math.random() * 20),
        averageAmount: Math.round(100 + Math.random() * 300),
        flaggedTransactions: Math.round(Math.random() * 2)
      },
      lastAssessment: new Date().toISOString(),
      recommendations: [
        'Monitor for unusual activity patterns',
        'Verify identity for high-value transactions'
      ]
    };
  }

  private checkEmailRisk(email: string): RiskFactor {
    const domain = email.split('@')[1]?.toLowerCase();
    
    if (this.suspiciousEmails.some(suspicious => domain?.includes(suspicious))) {
      return {
        name: 'Suspicious Email Domain',
        severity: 'high',
        score: 30,
        description: 'Email from temporary or suspicious domain'
      };
    }

    // Check for suspicious patterns
    if (email.includes('+') || email.match(/\d{8,}/)) {
      return {
        name: 'Email Pattern Risk',
        severity: 'low',
        score: 10,
        description: 'Email contains suspicious patterns'
      };
    }

    return { name: '', severity: 'low', score: 0, description: '' };
  }

  private checkIpRisk(ipAddress: string): RiskFactor {
    // Placeholder IP risk logic
    const ipParts = ipAddress.split('.');
    
    // Check for private/local IPs (lower risk)
    if (ipAddress.startsWith('192.168.') || ipAddress.startsWith('10.') || ipAddress.startsWith('127.')) {
      return { name: '', severity: 'low', score: 0, description: '' };
    }

    // Simulate suspicious IP detection
    const lastOctet = parseInt(ipParts[3] || '0');
    if (lastOctet > 250) {
      return {
        name: 'Suspicious IP Range',
        severity: 'medium',
        score: 20,
        description: 'IP address from suspicious range'
      };
    }

    return { name: '', severity: 'low', score: 0, description: '' };
  }

  private checkUserAgentRisk(userAgent: string): RiskFactor {
    const userAgentLower = userAgent.toLowerCase();
    
    if (this.suspiciousUserAgents.some(suspicious => userAgentLower.includes(suspicious))) {
      return {
        name: 'Automated User Agent',
        severity: 'high',
        score: 40,
        description: 'Request appears to be from automated tool'
      };
    }

    // Check for missing or minimal user agent
    if (userAgent.length < 20) {
      return {
        name: 'Minimal User Agent',
        severity: 'medium',
        score: 15,
        description: 'User agent string is unusually short'
      };
    }

    return { name: '', severity: 'low', score: 0, description: '' };
  }

  private checkTransactionAmountRisk(amount: number): RiskFactor {
    // High-value transactions are riskier
    if (amount > 5000) {
      return {
        name: 'High Transaction Amount',
        severity: 'high',
        score: 25,
        description: `Transaction amount $${amount} exceeds normal range`
      };
    }

    // Very low amounts might be testing
    if (amount < 10) {
      return {
        name: 'Suspicious Low Amount',
        severity: 'medium',
        score: 15,
        description: 'Unusually low transaction amount'
      };
    }

    return { name: '', severity: 'low', score: 0, description: '' };
  }

  private checkAccountAgeRisk(accountAge: number): RiskFactor {
    // New accounts are riskier
    if (accountAge < 1) {
      return {
        name: 'New Account',
        severity: 'high',
        score: 35,
        description: 'Account created less than 1 day ago'
      };
    }

    if (accountAge < 7) {
      return {
        name: 'Recent Account',
        severity: 'medium',
        score: 20,
        description: 'Account created less than 1 week ago'
      };
    }

    return { name: '', severity: 'low', score: 0, description: '' };
  }

  private checkBillingAddressRisk(address: any): RiskFactor {
    // Check for high-risk countries
    if (this.highRiskCountries.includes(address.country)) {
      return {
        name: 'High-Risk Country',
        severity: 'medium',
        score: 25,
        description: `Billing address in high-risk country: ${address.country}`
      };
    }

    // Check for incomplete address
    if (!address.street || !address.city || !address.zipCode) {
      return {
        name: 'Incomplete Address',
        severity: 'low',
        score: 10,
        description: 'Billing address is incomplete'
      };
    }

    return { name: '', severity: 'low', score: 0, description: '' };
  }

  private checkUserHistoryRisk(previousBookings: number, accountAge: number): RiskFactor {
    // No previous bookings on old account is suspicious
    if (previousBookings === 0 && accountAge > 30) {
      return {
        name: 'Inactive Account Pattern',
        severity: 'medium',
        score: 20,
        description: 'Old account with no previous activity'
      };
    }

    // Too many bookings for new account
    if (previousBookings > 10 && accountAge < 30) {
      return {
        name: 'High Activity New Account',
        severity: 'medium',
        score: 15,
        description: 'Unusually high activity for new account'
      };
    }

    return { name: '', severity: 'low', score: 0, description: '' };
  }

  private calculateConfidence(riskFactors: RiskFactor[], request: FraudDetectionRequest): number {
    let confidence = 0.6;

    // More data points = higher confidence
    let dataPoints = 3; // userId, email, IP are always present
    if (request.userAgent) dataPoints++;
    if (request.transactionAmount) dataPoints++;
    if (request.billingAddress) dataPoints++;
    if (request.accountAge !== undefined) dataPoints++;
    if (request.previousBookings !== undefined) dataPoints++;

    confidence += (dataPoints - 3) * 0.05;

    // More risk factors = higher confidence in assessment
    confidence += riskFactors.length * 0.03;

    // High severity factors increase confidence
    const highSeverityFactors = riskFactors.filter(f => f.severity === 'high').length;
    confidence += highSeverityFactors * 0.05;

    return Math.max(0.5, Math.min(0.95, confidence));
  }

  private getRecommendation(riskScore: number, confidence: number): 'approve' | 'review' | 'decline' {
    if (riskScore >= 80 || (riskScore >= 70 && confidence >= 0.8)) {
      return 'decline';
    }
    
    if (riskScore >= 40 || (riskScore >= 30 && confidence < 0.7)) {
      return 'review';
    }
    
    return 'approve';
  }

  private generateReasonCode(riskFactors: RiskFactor[], isFraudulent: boolean): string {
    if (!isFraudulent) {
      return 'APPROVED_LOW_RISK';
    }

    const highRiskFactors = riskFactors.filter(f => f.severity === 'high');
    if (highRiskFactors.length > 0) {
      const primaryFactor = highRiskFactors[0].name.toUpperCase().replace(/\s+/g, '_');
      return `DECLINED_${primaryFactor}`;
    }

    return 'DECLINED_MULTIPLE_RISK_FACTORS';
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}