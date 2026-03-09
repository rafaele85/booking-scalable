import { TypeOrmModuleOptions } from "@nestjs/typeorm";

export const readDatabaseConfig: TypeOrmModuleOptions = {
    name: 'read',
    type: 'postgres',
    host: 'localhost',
    port: 5434,
    username: 'booking',
    password: 'booking',
    database: 'booking_read',
    synchronize: false,
    entities: [],
};

