import mongoose from 'mongoose';

const { Schema } = mongoose;

const textSchema = new Schema({ 
    text: { type: String, required: true },
    created: { type: Date, default: Date.now },
    pinnedAt: { type: Date, default: null },
    important: { type: Boolean, default: false },
    pin: { type: Boolean, default: false },
    hidden: { type: Boolean, default: false },
    user: { type: Schema.Types.ObjectId, ref: 'User' },
    clientMutationId: { type: String },
    restoredFrom: { type: Schema.Types.ObjectId, ref: 'Backup' }
});

textSchema.index({ restoredFrom: 1 }, { unique: true, sparse: true });
textSchema.index(
    { user: 1, clientMutationId: 1 },
    {
        unique: true,
        partialFilterExpression: { clientMutationId: { $type: 'string' } }
    }
);

export default mongoose.model('Text', textSchema);
