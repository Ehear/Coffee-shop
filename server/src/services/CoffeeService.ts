export type CoffeeType = 'hot' | 'iced' | 'frappe'

export interface Coffee {
  id: number
  name: string
  price: number
  type: CoffeeType
  description: string
  available: boolean
}

export interface CreateCoffeeInput {
  name: string
  price: number
  type: CoffeeType
  description?: string
  available?: boolean
}

export interface UpdateCoffeeInput {
  name?: string
  price?: number
  type?: CoffeeType
  description?: string
  available?: boolean
}

export const defaultCoffees: Coffee[] = [
  {
    id: 1,
    name: 'Espresso',
    price: 50,
    type: 'hot',
    description: 'ช็อตเอสเพรสโซเข้มข้น หอมกลิ่นกาแฟคั่วสด',
    available: true,
  },
  {
    id: 2,
    name: 'Latte',
    price: 70,
    type: 'iced',
    description: 'เอสเพรสโซผสมนมสดเย็น นุ่มละมุน',
    available: true,
  },
  {
    id: 3,
    name: 'Mocha',
    price: 70,
    type: 'frappe',
    description: 'กาแฟปั่นผสมช็อกโกแลตเข้มข้น',
    available: false,
  },
  {
    id: 4,
    name: 'Americano',
    price: 55,
    type: 'iced',
    description: 'เอสเพรสโซผสมน้ำเย็น สดชื่น ดื่มง่าย',
    available: true,
  },
  {
    id: 5,
    name: 'Cappuccino',
    price: 60,
    type: 'hot',
    description: 'เอสเพรสโซร้อนพร้อมฟองนมนุ่ม',
    available: true,
  },
]

export class CoffeeService {
  #items: Coffee[]
  #nextId: number

  constructor(seed: Coffee[] = defaultCoffees) {
    this.#items = seed.map((item) => ({ ...item }))
    const maxId = this.#items.reduce((max, item) => (item.id > max ? item.id : max), 0)
    this.#nextId = maxId + 1
  }

  findAll(): Coffee[] {
    return this.#items.map((item) => ({ ...item }))
  }

  findById(id: number): Coffee | undefined {
    const found = this.#items.find((item) => item.id === id)
    return found ? { ...found } : undefined
  }

  create(input: CreateCoffeeInput): Coffee {
    const newCoffee: Coffee = {
      id: this.#nextId++,
      name: input.name.trim(),
      price: input.price,
      type: input.type,
      description: input.description ?? '',
      available: input.available ?? true,
    }
    this.#items.push(newCoffee)
    return { ...newCoffee }
  }

  update(id: number, input: UpdateCoffeeInput): Coffee | undefined {
    const coffee = this.#items.find((item) => item.id === id)
    if (!coffee) return undefined

    if (input.name !== undefined) coffee.name = input.name.trim()
    if (input.price !== undefined) coffee.price = input.price
    if (input.type !== undefined) coffee.type = input.type
    if (input.description !== undefined) coffee.description = input.description
    if (input.available !== undefined) coffee.available = input.available

    return { ...coffee }
  }

  delete(id: number): boolean {
    const index = this.#items.findIndex((item) => item.id === id)
    if (index === -1) return false
    this.#items.splice(index, 1)
    return true
  }
}
