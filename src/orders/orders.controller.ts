import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';

import { CreateOrderDto } from './dto/create-order.dto.js';
import { UpdateOrderDto } from './dto/update-order.dto.js';

@Controller('orders')
export class OrdersController {

  @Post()
  create(@Body() createOrderDto: CreateOrderDto) {
    return;
  }

  @Get()
  findAll() {
    return;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return;
  }
}
