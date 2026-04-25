import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { QueueResolverModule } from './queue-resolver/queue-resolver.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    QueueResolverModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
