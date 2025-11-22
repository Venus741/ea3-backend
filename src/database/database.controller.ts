import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { DatabaseService } from './database.service';
import { TableDto } from './tableDto/table.dto';

@Controller('database')
export class DatabaseController {
    constructor(private readonly databaseService: DatabaseService) {}

    @Post()
    create(@Body() data: TableDto) {
        return this.databaseService.create(data);
    }

    @Get()
    getAll() {
        return this.databaseService.getAll();
    }

    @Get(':name')
    getByName(@Param('name') name: string) {
        return this.databaseService.getByName(name);
    }
}
