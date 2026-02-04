// Google Sheets integration for lead capture
import { google } from 'googleapis';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=google-sheet',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('Google Sheet not connected');
  }
  return accessToken;
}

async function getUncachableGoogleSheetClient() {
  const accessToken = await getAccessToken();

  const oauth2Client = new google.auth.OAuth2();
  oauth2Client.setCredentials({
    access_token: accessToken
  });

  return google.sheets({ version: 'v4', auth: oauth2Client });
}

let spreadsheetId: string | null = null;

async function getOrCreateSpreadsheet() {
  const sheets = await getUncachableGoogleSheetClient();
  
  // Check if we have a stored spreadsheet ID in env
  if (process.env.GRUNT_LEADS_SPREADSHEET_ID) {
    spreadsheetId = process.env.GRUNT_LEADS_SPREADSHEET_ID;
    return spreadsheetId;
  }

  // If we already found/created one this session, use it
  if (spreadsheetId) {
    return spreadsheetId;
  }

  // Create new spreadsheet with headers
  const createResponse = await sheets.spreadsheets.create({
    requestBody: {
      properties: {
        title: 'Grunt AI - Free Tools Leads',
      },
      sheets: [
        {
          properties: {
            title: 'Leads',
          },
          data: [
            {
              startRow: 0,
              startColumn: 0,
              rowData: [
                {
                  values: [
                    { userEnteredValue: { stringValue: 'Name' } },
                    { userEnteredValue: { stringValue: 'Email' } },
                    { userEnteredValue: { stringValue: 'Locale' } },
                    { userEnteredValue: { stringValue: 'Tool' } },
                    { userEnteredValue: { stringValue: 'Timestamp' } },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  });

  spreadsheetId = createResponse.data.spreadsheetId!;
  console.log('Created new leads spreadsheet:', spreadsheetId);
  console.log('Spreadsheet URL:', `https://docs.google.com/spreadsheets/d/${spreadsheetId}`);
  
  return spreadsheetId;
}

export async function addLeadToSheet(name: string, email: string, locale: string, toolName: string): Promise<boolean> {
  try {
    const sheets = await getUncachableGoogleSheetClient();
    const sheetId = await getOrCreateSpreadsheet();
    
    const timestamp = new Date().toISOString();
    
    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: 'Leads!A:E',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[name, email, locale, toolName, timestamp]],
      },
    });

    console.log(`Lead added to Google Sheet: ${email} (${locale})`);
    return true;
  } catch (error) {
    console.error('Error adding lead to Google Sheet:', error);
    return false;
  }
}
