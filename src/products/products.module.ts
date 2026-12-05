import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';

import { ProductsController } from './products.controller.js';
import { PRODUCT_SERVICE } from '../config/services.js';
import { envs } from '../config/envs.js';

@Module({
  controllers: [ProductsController],
  providers: [],
  imports: [
    ClientsModule.register([
      {
        name: PRODUCT_SERVICE,
        transport: Transport.TCP,
        options: {
          host: envs.PRODUCT_MICROSERVICE_HOST,
          port: envs.PRODUCT_MICROSERVICE_PORT,
        },
      },
    ]),
  ],
})
export class ProductsModule {}
