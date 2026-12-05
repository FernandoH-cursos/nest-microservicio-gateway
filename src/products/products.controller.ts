import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';

@Controller('products')
export class ProductsController {
  constructor() {}

  @Post()
  createProduct(@Body() body: any) {
    return 'Crea un producto';
  }

  @Get()
  findAllProducts() {
    return 'Devuelve todos los productos';
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return `Devuelve el producto con ID: ${id}`;
  }


  @Delete(':id')
  deleteProduct(@Param('id') id: string) {
    return `Elimina el producto con ID: ${id}`;
  }

  @Patch(':id')
  patchProduct(@Param('id') id: string, @Body() body: any) {
    return `Actualiza el producto con ID: ${id}`;
  }
}
