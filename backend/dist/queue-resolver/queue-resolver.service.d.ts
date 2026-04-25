import { ConfigService } from '@nestjs/config';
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
export declare class QueueResolverService {
    private configService;
    private genAI;
    constructor(configService: ConfigService);
    resolve(dto: ResolveQueueDto): Promise<QueueResolverResponse>;
}
