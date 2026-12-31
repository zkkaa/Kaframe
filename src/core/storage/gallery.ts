import Dexie, { type Table } from 'dexie'

export type SavedStrip = { id: number; blob: Blob }

class KaframeDB extends Dexie {
  strips!: Table<SavedStrip, number>
  constructor() {
    super('kaframe')
    this.version(1).stores({ strips: 'id' })
  }
}
export const db = new KaframeDB()
// id = waktu sesi foto, jadi mengubah hiasan memperbarui entri yang sama.
export const saveStrip = (id: number, blob: Blob) => db.strips.put({ id, blob })
export const listStrips = () => db.strips.orderBy('id').reverse().toArray()
export const removeStrip = (id: number) => db.strips.delete(id)
