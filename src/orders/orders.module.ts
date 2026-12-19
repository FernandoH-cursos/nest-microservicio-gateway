import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

import { OrdersController } from './orders.controller.js';
import { ORDER_SERVICE } from '../config/services.js';
import { envs } from '../config/envs.js';

@Module({
  controllers: [OrdersController],
  imports: [
      ClientsModule.register([
        {
          name: ORDER_SERVICE,
          transport: Transport.TCP,
          options: {
            host: envs.ORDER_MICROSERVICE_HOST,
            port: envs.ORDER_MICROSERVICE_PORT,
          },
        },
      ]),
    ],
})
export class OrdersModule {}
