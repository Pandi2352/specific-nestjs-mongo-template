import { Prop, Schema } from '@nestjs/mongoose';
import { v4 as uuidv4 } from 'uuid';

@Schema({
    timestamps: true,
    toJSON: {
        virtuals: true,
        transform: (doc, ret) => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const obj = ret as any;
            obj.id = obj._id;
            delete obj._id;
            delete obj.__v;
        },
    },
    toObject: {
        virtuals: true,
        transform: (doc, ret) => {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const obj = ret as any;
            obj.id = obj._id;
            delete obj._id;
            delete obj.__v;
        },
    },
})
export class BaseSchema {
    @Prop({
        type: String,
        default: uuidv4,
    })
    _id: string;
}
