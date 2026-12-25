import { Hono } from 'hono'
import type { CoffeeService, CoffeeType } from '../services/CoffeeService.ts'

function isCoffeeType(value: unknown): value is CoffeeType {
  return value === 'hot' || value === 'iced' || value === 'frappe'
}

export function createCoffeeRoutes(service: CoffeeService) {
  return new Hono()
    // GET /api/coffees - ดึงรายการเมนูกาแฟทั้งหมด
    .get('/', (c) => {
      return c.json(service.findAll(), 200)
    })
    // GET /api/coffees/:id - ดึงเมนูกาแฟตาม id
    .get('/:id', (c) => {
      const id = Number(c.req.param('id'))
      const coffee = service.findById(id)

      if (!coffee) {
        return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404)
      }

      return c.json(coffee, 200)
    })
    // POST /api/coffees - เพิ่มเมนูกาแฟใหม่
    .post('/', async (c) => {
      const raw: unknown = await c.req.json().catch(() => null)
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        return c.json({ error: 'รูปแบบข้อมูล JSON ไม่ถูกต้อง' }, 400)
      }

      const body = raw as Record<string, unknown>
      const { name, price, type, description, available } = body

      if (
        typeof name !== 'string' ||
        name.trim() === '' ||
        typeof price !== 'number' ||
        Number.isNaN(price) ||
        !isCoffeeType(type)
      ) {
        return c.json(
          {
            error:
              'กรุณาระบุ name (ข้อความที่ไม่ว่าง), price (ตัวเลข) และ type (hot | iced | frappe) ให้ครบถ้วน',
          },
          400,
        )
      }

      if (description !== undefined && description !== null && typeof description !== 'string') {
        return c.json({ error: 'description ต้องเป็นข้อความ' }, 400)
      }

      if (available !== undefined && available !== null && typeof available !== 'boolean') {
        return c.json({ error: 'available ต้องเป็นค่า true หรือ false' }, 400)
      }

      const newCoffee = service.create({
        name,
        price,
        type,
        description: description ?? '',
        available: available ?? true,
      })

      return c.json(newCoffee, 201)
    })
    // PATCH /api/coffees/:id - แก้ไขข้อมูลบางส่วนของเมนูกาแฟ
    .patch('/:id', async (c) => {
      const id = Number(c.req.param('id'))
      if (!service.findById(id)) {
        return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404)
      }

      const raw: unknown = await c.req.json().catch(() => null)
      if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
        return c.json({ error: 'รูปแบบข้อมูล JSON ไม่ถูกต้อง' }, 400)
      }

      const body = raw as Record<string, unknown>
      const { name, price, type, description, available } = body

      if (name !== undefined && (typeof name !== 'string' || name.trim() === '')) {
        return c.json({ error: 'name ต้องเป็นข้อความที่ไม่ว่าง' }, 400)
      }
      if (price !== undefined && (typeof price !== 'number' || Number.isNaN(price))) {
        return c.json({ error: 'price ต้องเป็นตัวเลข' }, 400)
      }
      if (type !== undefined && !isCoffeeType(type)) {
        return c.json({ error: 'type ต้องเป็น hot, iced หรือ frappe' }, 400)
      }
      if (description !== undefined && typeof description !== 'string') {
        return c.json({ error: 'description ต้องเป็นข้อความ' }, 400)
      }
      if (available !== undefined && typeof available !== 'boolean') {
        return c.json({ error: 'available ต้องเป็นค่า true หรือ false' }, 400)
      }

      const updated = service.update(id, {
        name: name as string | undefined,
        price: price as number | undefined,
        type: type as CoffeeType | undefined,
        description: description as string | undefined,
        available: available as boolean | undefined,
      })

      return c.json(updated, 200)
    })
    // DELETE /api/coffees/:id - ลบเมนูกาแฟ
    .delete('/:id', (c) => {
      const id = Number(c.req.param('id'))
      const deleted = service.delete(id)

      if (!deleted) {
        return c.json({ error: 'ไม่พบเมนูกาแฟที่ระบุ' }, 404)
      }

      return c.body(null, 204)
    })
}
