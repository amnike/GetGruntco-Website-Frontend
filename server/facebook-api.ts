import crypto from 'crypto';

interface FacebookEventData {
  event_name: string;
  event_time: number;
  event_id?: string;
  user_data: {
    email?: string;
    phone?: string;
    client_ip_address?: string;
    client_user_agent?: string;
    fbc?: string;
    fbp?: string;
  };
  custom_data?: {
    value?: number;
    currency?: string;
    content_ids?: string[];
    content_type?: string;
    [key: string]: any;
  };
  event_source_url?: string;
  action_source: 'website';
}

interface FacebookConversionPayload {
  data: FacebookEventData[];
  access_token: string;
}

export class FacebookConversionAPI {
  private accessToken: string;
  private pixelId: string;

  constructor(accessToken: string, pixelId: string) {
    this.accessToken = accessToken;
    this.pixelId = pixelId;
  }

  async sendEvent(eventData: FacebookEventData): Promise<boolean> {
    try {
      const payload: FacebookConversionPayload = {
        data: [eventData],
        access_token: this.accessToken
      };

      const response = await fetch(
        `https://graph.facebook.com/v18.0/${this.pixelId}/events`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload)
        }
      );

      const result = await response.json();
      
      if (!response.ok) {
        console.error('Facebook Conversion API error:', result);
        return false;
      }

      console.log('Facebook Conversion API success:', result);
      return true;
    } catch (error) {
      console.error('Facebook Conversion API request failed:', error);
      return false;
    }
  }

  async trackPurchase(data: {
    value: number;
    currency: string;
    email?: string;
    phone?: string;
    clientIp?: string;
    userAgent?: string;
    eventSourceUrl?: string;
    fbc?: string;
    fbp?: string;
    eventId?: string;
  }): Promise<boolean> {
    const eventData: FacebookEventData = {
      event_name: 'Purchase',
      event_time: Math.floor(Date.now() / 1000),
      event_id: data.eventId,
      user_data: {
        email: data.email ? this.hashEmail(data.email) : undefined,
        phone: this.safeHashPhone(data.phone),
        client_ip_address: data.clientIp,
        client_user_agent: data.userAgent,
        fbc: data.fbc,
        fbp: data.fbp,
      },
      custom_data: {
        value: data.value,
        currency: data.currency,
        content_type: 'product'
      },
      event_source_url: data.eventSourceUrl,
      action_source: 'website'
    };

    return this.sendEvent(eventData);
  }

  async trackLead(data: {
    email?: string;
    phone?: string;
    clientIp?: string;
    userAgent?: string;
    eventSourceUrl?: string;
    fbc?: string;
    fbp?: string;
    value?: number;
    eventId?: string;
  }): Promise<boolean> {
    const eventData: FacebookEventData = {
      event_name: 'Lead',
      event_time: Math.floor(Date.now() / 1000),
      event_id: data.eventId,
      user_data: {
        email: data.email ? this.hashEmail(data.email) : undefined,
        phone: this.safeHashPhone(data.phone),
        client_ip_address: data.clientIp,
        client_user_agent: data.userAgent,
        fbc: data.fbc,
        fbp: data.fbp,
      },
      custom_data: data.value ? {
        value: data.value,
        currency: 'USD'
      } : undefined,
      event_source_url: data.eventSourceUrl,
      action_source: 'website'
    };

    return this.sendEvent(eventData);
  }

  async trackInitiateCheckout(data: {
    value?: number;
    currency?: string;
    email?: string;
    phone?: string;
    clientIp?: string;
    userAgent?: string;
    eventSourceUrl?: string;
    fbc?: string;
    fbp?: string;
    eventId?: string;
  }): Promise<boolean> {
    const eventData: FacebookEventData = {
      event_name: 'InitiateCheckout',
      event_time: Math.floor(Date.now() / 1000),
      event_id: data.eventId,
      user_data: {
        email: data.email ? this.hashEmail(data.email) : undefined,
        phone: this.safeHashPhone(data.phone),
        client_ip_address: data.clientIp,
        client_user_agent: data.userAgent,
        fbc: data.fbc,
        fbp: data.fbp,
      },
      custom_data: data.value ? {
        value: data.value,
        currency: data.currency || 'USD'
      } : undefined,
      event_source_url: data.eventSourceUrl,
      action_source: 'website'
    };

    return this.sendEvent(eventData);
  }

  private hashEmail(email: string): string {
    // Normalize email: lowercase and trim whitespace
    const normalized = email.toLowerCase().trim();
    // Hash with SHA-256 as required by Meta CAPI
    return crypto.createHash('sha256').update(normalized).digest('hex');
  }

  private hashPhone(phone: string): string {
    // Normalize phone: remove all non-digit characters (Meta requires digits only for E.164)
    let normalized = phone.replace(/[^\d]/g, '');
    
    // If no country code and looks like US number (10 digits), add country code 1
    if (normalized.length === 10) {
      normalized = '1' + normalized;
    }
    
    // Validate E.164 format (11-15 digits with country code)
    if (normalized.length < 11 || normalized.length > 15) {
      // Invalid phone number - don't hash, this will be omitted from user_data
      throw new Error('Invalid phone number for hashing');
    }
    
    // Hash with SHA-256 as required by Meta CAPI (digits only, no + symbol)
    return crypto.createHash('sha256').update(normalized).digest('hex');
  }

  private safeHashPhone(phone?: string): string | undefined {
    if (!phone) return undefined;
    
    try {
      return this.hashPhone(phone);
    } catch (error) {
      // Invalid phone number - omit from user_data rather than sending invalid data
      console.log(`Omitting invalid phone number from Facebook tracking: ${error}`);
      return undefined;
    }
  }
}