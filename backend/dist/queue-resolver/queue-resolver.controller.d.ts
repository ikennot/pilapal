import { QueueResolverService } from './queue-resolver.service';
import { ResolveQueueDto } from './dto/resolve-queue.dto';
export declare class QueueResolverController {
    private readonly queueResolverService;
    constructor(queueResolverService: QueueResolverService);
    resolve(resolveQueueDto: ResolveQueueDto): Promise<import("./queue-resolver.service").QueueResolverResponse>;
}
