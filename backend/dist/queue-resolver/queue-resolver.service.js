"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueueResolverService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const generative_ai_1 = require("@google/generative-ai");
let QueueResolverService = class QueueResolverService {
    configService;
    genAI;
    constructor(configService) {
        this.configService = configService;
        const apiKey = this.configService.get('GEMINI_API_KEY');
        if (!apiKey) {
            throw new Error('GEMINI_API_KEY is not set in environment variables.');
        }
        this.genAI = new generative_ai_1.GoogleGenerativeAI(apiKey);
    }
    async resolve(dto) {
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
            const cleaned = text
                .replace(/^```json\s*/i, '')
                .replace(/^```\s*/i, '')
                .replace(/```\s*$/i, '')
                .trim();
            const parsed = JSON.parse(cleaned);
            return parsed;
        }
        catch (error) {
            console.error('Gemini API error:', error);
            throw new common_1.InternalServerErrorException('Nagkaroon ng error sa AI. Subukan ulit mamaya.');
        }
    }
};
exports.QueueResolverService = QueueResolverService;
exports.QueueResolverService = QueueResolverService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [typeof (_a = typeof config_1.ConfigService !== "undefined" && config_1.ConfigService) === "function" ? _a : Object])
], QueueResolverService);
//# sourceMappingURL=queue-resolver.service.js.map