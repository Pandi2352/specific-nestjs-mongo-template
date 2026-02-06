import { transports, format } from 'winston';
import { WinstonModuleOptions } from 'nest-winston';

export const winstonConfig: WinstonModuleOptions = {
    transports: [
        new transports.Console({
            format: format.combine(
                format.timestamp(),
                format.ms(),
                format.colorize(),
                format.printf(({ timestamp, level, message, context, ms }) => {
                    return `${timestamp} [${level}] [${context || 'Application'}] ${message} ${ms}`;
                }),
            ),
        }),
        // You can add File transports here for production
        // new transports.File({ filename: 'error.log', level: 'error' }),
        // new transports.File({ filename: 'combined.log' }),
    ],
};
