import { Body, Controller, Post } from '@nestjs/common';
import { QueueResolverService } from './queue-resolver.service';
import { ResolveQueueDto } from './dto/resolve-queue.dto';

@Controller('queue-resolver')
export class QueueResolverController {
  constructor(private readonly queueResolverService: QueueResolverService) {}

  @Post('resolve')
  async resolve(@Body() resolveQueueDto: ResolveQueueDto) {
    return this.queueResolverService.resolve(resolveQueueDto);
  }
}
