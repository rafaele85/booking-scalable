import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { readDatabaseConfig } from './read-database.config';
import { writeDatabaseConfig } from './write-database.config';

@Module({
    imports: [
        TypeOrmModule.forRoot(writeDatabaseConfig),
        TypeOrmModule.forRoot(readDatabaseConfig),
    ]
})
export class AppModule {}