// src/users/users.service.ts
// Servicio de usuarios - operaciones CRUD sobre la colección users de MongoDB

import { Injectable, NotFoundException } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import { Model } from 'mongoose'
import { User, UserDocument } from './schemas/user.schema'

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
  ) {}

  /**
   * Buscar un usuario por su email (usado en login y validación)
   */
  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.userModel.findOne({ email: email.toLowerCase() }).exec()
  }

  /**
   * Buscar un usuario por su ID (usado en guards JWT)
   */
  async findById(id: string): Promise<UserDocument | null> {
    return this.userModel.findById(id).exec()
  }

  /**
   * Crear un nuevo usuario en la base de datos
   */
  async create(data: {
    nombre: string
    email: string
    password: string
  }): Promise<UserDocument> {
    const nuevoUsuario = new this.userModel({
      nombre: data.nombre,
      email: data.email.toLowerCase(),
      password: data.password,
    })
    return nuevoUsuario.save()
  }

  /**
   * Obtener el perfil de un usuario por ID (sin password)
   */
  async getMiPerfil(userId: string): Promise<UserDocument> {
    const usuario = await this.userModel
      .findById(userId)
      .select('-password')
      .exec()

    if (!usuario) {
      throw new NotFoundException('Usuario no encontrado')
    }

    return usuario
  }
}
