import { IsOptional, IsPositive, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class PaginationQueryDto {
    @ApiPropertyOptional({
        minimum: 1,
        default: 10,
    })
    @IsOptional()
    @Type(() => Number)
    @IsPositive()
    limit: number = 10;

    @ApiPropertyOptional({
        minimum: 0,
        default: 0,
    })
    @IsOptional()
    @Type(() => Number)
    @Min(0)
    offset: number = 0;
}
