import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { ResolveQueueDto } from './dto/resolve-queue.dto';

export interface QueueResolverResponse {
  isComplete: boolean;
  urgency: 'Low' | 'Medium' | 'High';
  missingDetails: string[];
  followUpQuestions: string[];
  temporaryAdvice: string;
  bestMove: string;
  reason: string;
  script: string;
  checklist: string[];
  fallbackPlan: string[];
  optionalMessage: string;
}

@Injectable()
export class QueueResolverService {
  private genAI: GoogleGenerativeAI;

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set in environment variables.');
    }
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  async resolve(dto: ResolveQueueDto): Promise<QueueResolverResponse> {
    const model = this.genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
    });

    const prompt = `
You are PilaPal, a helpful local Filipino queue assistant. A user is describing their queue situation.

Your job is to analyze the situation and return a structured JSON response.

CONTEXT (local PH queue problems to consider):
- cutoff times (e.g., 11AM cutoff, 4PM cutoff)
- priority lanes (PWD, senior, pregnant)
- pa-lista / number system (pila ng number bago mag-serve)
- wrong counter (pumunta sa maling window)
- cash-only counters (walang GCash/card)
- offline system (system down, manual lang)
- missing requirements (ID, documents, forms)
- asking guard / ate / kuya first before lining up
- lunch breaks of staff (12–1PM)
- peak hours vs quiet hours

USER SITUATION:
"${dto.situation}"

INSTRUCTIONS:
1. Analyze the situation carefully.
2. If important details are missing (e.g., time, place, purpose, documents needed), set isComplete to false and list them.
3. If complete enough, set isComplete to true and fill all fields.
4. ALWAYS fill temporaryAdvice regardless of completeness.
5. For "script", write a polite Taglish script the user can say to a guard/ate/kuya to get help.
6. For "checklist", list practical steps to do right now.
7. For "fallbackPlan", list what to do if the main plan fails.
8. For "optionalMessage", generate a short message if the user may need to inform a teacher, boss, appointment contact, or friend. Leave empty string if not applicable.
9. urgency can only be: "Low", "Medium", or "High". Base it on time pressure.
10. Response must be VALID JSON ONLY. No markdown. No extra text. No code blocks.

JSON SHAPE (return exactly this structure, no extra fields):
{
  "isComplete": boolean,
  "urgency": "Low" | "Medium" | "High",
  "missingDetails": string[],
  "followUpQuestions": string[],
  "temporaryAdvice": string,
  "bestMove": string,
  "reason": string,
  "script": string,
  "checklist": string[],
  "fallbackPlan": string[],
  "optionalMessage": string
}
`;

    try {
      const result = await model.generateContent(prompt);
      const text = result.response.text().trim();

      // Strip markdown code fences if model wraps in them
      const cleaned = text
        .replace(/^```json\s*/i, '')
        .replace(/^```\s*/i, '')
        .replace(/```\s*$/i, '')
        .trim();

      const parsed: QueueResolverResponse = JSON.parse(cleaned);
      return parsed;
    } catch (error) {
      console.error('Gemini API error:', error);
      throw new InternalServerErrorException(
        'Nagkaroon ng error sa AI. Subukan ulit mamaya.',
      );
    }
  }
}
