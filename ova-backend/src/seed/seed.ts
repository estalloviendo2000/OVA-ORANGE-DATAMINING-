// src/seed/seed.ts
// Script de seed para poblar MongoDB con las actividades del OVA
// Ejecutar con: npm run seed

import mongoose from 'mongoose'
import * as dotenv from 'dotenv'
import { actividadesCompetencia1 } from './seed-data'
import { actividadesCompetencia2 } from './seed-data-c2'
import { actividadesCompetencia3 } from './seed-data-c3'

// Cargar variables de entorno
dotenv.config()

// Schema simplificado para el seed (sin decoradores NestJS)
const actividadSchema = new mongoose.Schema({
  competencia: Number,
  elemento: Number,
  etapa: String,
  tipo: String,
  titulo: String,
  descripcion: String,
  instrucciones: String,
  contenido: [mongoose.Schema.Types.Mixed],
  recursos: [mongoose.Schema.Types.Mixed],
}, { timestamps: true })

// Índice único para evitar duplicados
actividadSchema.index({ competencia: 1, elemento: 1, etapa: 1 }, { unique: true })

async function runSeed() {
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ova-orange-db'

  console.log('🌱 Iniciando seed de actividades del OVA...')
  console.log(`📦 Conectando a: ${MONGO_URI}`)

  try {
    await mongoose.connect(MONGO_URI)
    console.log('✅ Conectado a MongoDB')

    // Obtener o crear el modelo
    const Actividad = mongoose.models.Activity ||
      mongoose.model('Activity', actividadSchema)

    // Combinar todas las actividades
    const todasLasActividades = [
      ...actividadesCompetencia1,
      ...actividadesCompetencia2,
      ...actividadesCompetencia3,
    ]

    console.log(`📝 Total de actividades a insertar: ${todasLasActividades.length}`)
    console.log('   (3 competencias × 3 elementos × 5 etapas = 45 actividades)\n')

    let insertadas = 0
    let actualizadas = 0

    for (const actividad of todasLasActividades) {
      const filtro = {
        competencia: actividad.competencia,
        elemento: actividad.elemento,
        etapa: actividad.etapa,
      }

     const resultado = await (Actividad as any).findOneAndUpdate(
        filtro,
        { $set: actividad },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      )

      // Si el documento fue creado en esta operación
      if (resultado.isNew !== undefined) {
        insertadas++
      } else {
        actualizadas++
      }

      console.log(
        `  ✓ C${actividad.competencia} E${actividad.elemento} ` +
        `[${actividad.etapa.padEnd(18)}] → ${actividad.titulo}`
      )
    }

    console.log('\n🎉 Seed completado exitosamente!')
    console.log(`   📊 Actividades procesadas: ${todasLasActividades.length}`)
    console.log(`   🆕 Nuevas: ${insertadas}`)
    console.log(`   🔄 Actualizadas: ${actualizadas}`)

  } catch (error) {
    console.error('❌ Error durante el seed:', error)
    process.exit(1)
  } finally {
    await mongoose.disconnect()
    console.log('🔌 Desconectado de MongoDB')
    process.exit(0)
  }
}

runSeed()
