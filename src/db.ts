
import Dexie, { type EntityTable } from 'dexie'

export interface TrainingRecord {
  id: string
  title: string
  sport: string
  date: string
  duration: number
  completed: boolean
  notes?: string
  createdAt: string
}

class SportAIDatabase extends Dexie {
  trainings!: EntityTable<TrainingRecord, 'id'>

  constructor() {
    super('SportAI')

    this.version(1).stores({
      trainings: 'id, date, sport, completed, createdAt',
    })
  }
}

export const db = new SportAIDatabase()

export async function getTrainings() {
  return db.trainings.orderBy('date').toArray()
}

export async function saveTraining(training: TrainingRecord) {
  return db.trainings.put(training)
}

export async function deleteTraining(id: string) {
  return db.trainings.delete(id)
}

export async function updateTraining(
  id: string,
  changes: Partial<TrainingRecord>,
) {
  return db.trainings.update(id, changes)
}

export async function getCompletedTrainings() {
  return db.trainings.where('completed').equals(1).toArray()
}
