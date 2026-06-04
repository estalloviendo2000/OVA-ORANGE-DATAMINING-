// src/users/schemas/user.schema.ts
// Schema de Mongoose para el modelo de Usuario

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose'
import { Document } from 'mongoose'

export type UserDocument = User & Document

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  nombre: string

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string

  @Prop({ required: true })
  password: string

  @Prop({ default: Date.now })
  fechaRegistro: Date

  @Prop({ default: 'estudiante', enum: ['estudiante', 'admin'] })
  rol: string
}

export const UserSchema = SchemaFactory.createForClass(User)

// Eliminar el campo password cuando se serializa a JSON (seguridad)
UserSchema.set('toJSON', {
  transform: (doc, ret) => {
    delete ret.password
    return ret
  },
})
