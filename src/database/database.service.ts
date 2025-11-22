import { Injectable, NotFoundException } from '@nestjs/common';
import { TableDto } from './tableDto/table.dto';

@Injectable()
export class DatabaseService {
    private table: TableDto[] = [
        {
            name:"carlos",
            email:"carlos@email.com"
        },
        {
            name: "joao",
            email: "joao@email.com"
        }
    ];

    create(data: TableDto) {
        const newData = this.table.push(data);
        return newData;
    }

    getAll() {
        return this.table;
    }

    getByName(name: string) {
        const dataName = this.table.find(n => n.name === name);
        if(!dataName) {
            throw new NotFoundException(`O nome ${dataName} não foi encontrado na tabela`);
        }
        return dataName;
    }
}