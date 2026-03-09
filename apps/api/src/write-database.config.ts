import { TypeOrmModuleOptions } from "@nestjs/typeorm";

export const writeDatabaseConfig: TypeOrmModuleOptions = {
    name: 'write',
    type: 'postgres',
    host: 'localhost',
    port: 5433,
    username: 'booking',
    password: 'booking',
    database: 'booking_events',
    synchronize: false,
    entities: [],
};

