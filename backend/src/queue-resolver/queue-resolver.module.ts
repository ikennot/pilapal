import { Module } from '@nestjs/common';
import { QueueResolverController } from './queue-resolver.controller';
import { QueueResolverService } from './queue-resolver.service';

@Module({
  controllers: [QueueResolverController],
  providers: [QueueResolverService],
})
export class QueueResolverModule {}
