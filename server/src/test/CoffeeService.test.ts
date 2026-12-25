import { describe, expect, it } from 'vitest'
import { CoffeeService, defaultCoffees } from '../services/CoffeeService.ts'

describe('CoffeeService', () => {
  it('findAll คืนรายการเมนูกาแฟทั้งหมดจากข้อมูลเริ่มต้น', () => {
    const service = new CoffeeService(defaultCoffees)
    const items = service.findAll()

    expect(items).toHaveLength(defaultCoffees.length)
    expect(items[0]?.name).toBe('Espresso')
  })

  it('findById คืนเมนูที่ตรงกับ id และคืน undefined เมื่อไม่พบ', () => {
    const service = new CoffeeService(defaultCoffees)

    expect(service.findById(2)?.name).toBe('Latte')
    expect(service.findById(999)).toBeUndefined()
  })

  it('create เพิ่มเมนูใหม่และกำหนด id ถัดไปให้อัตโนมัติ', () => {
    const service = new CoffeeService(defaultCoffees)
    const created = service.create({
      name: '  Matcha  ',
      price: 75,
      type: 'frappe',
    })

    expect(created).toEqual({
      id: 6,
      name: 'Matcha',
      price: 75,
      type: 'frappe',
      description: '',
      available: true,
    })
    expect(service.findAll()).toHaveLength(defaultCoffees.length + 1)
  })

  it('update แก้ไขข้อมูลบางส่วนของเมนูได้ เช่น เปลี่ยน available เป็น false', () => {
    const service = new CoffeeService(defaultCoffees)
    const updated = service.update(2, { available: false, price: 75 })

    expect(updated?.available).toBe(false)
    expect(updated?.price).toBe(75)
    expect(updated?.name).toBe('Latte')
    expect(service.update(999, { available: false })).toBeUndefined()
  })

  it('delete ลบเมนูที่มีอยู่ได้และคืน false เมื่อไม่พบ id', () => {
    const service = new CoffeeService(defaultCoffees)

    expect(service.delete(1)).toBe(true)
    expect(service.findById(1)).toBeUndefined()
    expect(service.delete(1)).toBe(false)
  })

  it('ไม่แก้ไขข้อมูลใน seed ต้นฉบับเมื่อเพิ่มหรือแก้ไขข้อมูล', () => {
    const seed = defaultCoffees.map((item) => ({ ...item }))
    const service = new CoffeeService(seed)

    service.create({ name: 'Cocoa', price: 65, type: 'iced' })
    service.update(1, { available: false })
    service.delete(3)

    expect(seed).toHaveLength(defaultCoffees.length)
    expect(seed[0]?.available).toBe(true)
  })
})
