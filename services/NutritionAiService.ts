const N8N_URL = 'http://192.168.0.182:5678/webhook/29b4db33-7ef5-4acf-a4f4-5cc33317d2af';

const SESSION_ID = `session-${Date.now()}`;

export interface N8nResponse {
  output?: string;
  response?: string;
  message?: string;
  [key: string]: any;
}

export class NutritionAiService {
  private static sessionId: string = SESSION_ID;

  static async sendMessage(message: string): Promise<string> {
    try {
      console.log('🚀 Sending to Nutrition AI:', message);
      console.log('🔗 Target URL:', N8N_URL);
      
      const response = await fetch(N8N_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          message: message,
          sessionId: this.sessionId,
        }),
      });

      const textResult = await response.text();
      console.log('🔍 RAW n8n Response:', textResult);

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} - ${textResult}`);
      }

      if (!textResult) {
         throw new Error("Empty response from n8n. Check your 'Respond to Webhook' node.");
      }

      // 2. Tsaka i-parse as JSON
      const data: N8nResponse = JSON.parse(textResult);
      console.log('✅ Parsed AI Data:', data);

      // 3. Return the correct field
      if (data.output) return data.output;
      if (data.response) return data.response;
      if (data.message) return data.message;
      
      return "I received a response but it didn't have the expected 'output' field.";

    } catch (error) {
      console.error('❌ AI Service Error:', error);
      throw error; 
    }
  }
}