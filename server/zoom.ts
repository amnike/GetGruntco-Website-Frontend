interface ZoomAuthResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

interface ZoomMeetingResponse {
  id: number;
  topic: string;
  start_time: string;
  join_url: string;
  start_url: string;
  password: string;
}

interface CreateMeetingData {
  topic: string;
  start_time: string;
  duration: number;
  timezone: string;
}

export class ZoomService {
  private accountId: string;
  private clientId: string;
  private clientSecret: string;

  constructor() {
    this.accountId = process.env.ZOOM_ACCOUNT_ID!;
    this.clientId = process.env.ZOOM_CLIENT_ID!;
    this.clientSecret = process.env.ZOOM_CLIENT_SECRET!;

    if (!this.accountId || !this.clientId || !this.clientSecret) {
      throw new Error('Zoom credentials not configured');
    }
  }

  private async getAccessToken(): Promise<string> {
    const credentials = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');
    
    const response = await fetch('https://zoom.us/oauth/token', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${credentials}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'account_credentials',
        account_id: this.accountId,
      }),
    });

    if (!response.ok) {
      throw new Error(`Failed to get Zoom access token: ${response.statusText}`);
    }

    const data: ZoomAuthResponse = await response.json();
    return data.access_token;
  }

  async createMeeting(meetingData: CreateMeetingData): Promise<ZoomMeetingResponse> {
    const accessToken = await this.getAccessToken();

    const response = await fetch('https://api.zoom.us/v2/users/me/meetings', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        topic: meetingData.topic,
        type: 2, // Scheduled meeting
        start_time: meetingData.start_time,
        duration: meetingData.duration,
        timezone: meetingData.timezone,
        settings: {
          host_video: true,
          participant_video: true,
          join_before_host: false,
          mute_upon_entry: true,
          waiting_room: true,
          audio: 'both',
          auto_recording: 'none',
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to create Zoom meeting: ${response.statusText} - ${errorText}`);
    }

    return await response.json();
  }

  formatMeetingDateTime(date: string, time: string): string {
    // Convert date (e.g., "8/4/2025") and time (e.g., "9:30 AM EST") to ISO format
    const [month, day, year] = date.split('/');
    const [timeStr, meridiem, timezone] = time.split(' ');
    const [hours, minutes] = timeStr.split(':');
    
    let hour24 = parseInt(hours);
    if (meridiem === 'PM' && hour24 !== 12) {
      hour24 += 12;
    } else if (meridiem === 'AM' && hour24 === 12) {
      hour24 = 0;
    }

    // Create date in EST timezone
    const meetingDate = new Date(`${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}T${hour24.toString().padStart(2, '0')}:${minutes}:00`);
    
    return meetingDate.toISOString();
  }
}

export const zoomService = new ZoomService();