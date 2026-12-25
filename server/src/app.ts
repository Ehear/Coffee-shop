import { Hono } from 'hono'
import { createCoffeeRoutes } from './routes/coffees.ts'
import { CoffeeService } from './services/CoffeeService.ts'

export function createApp(service: CoffeeService = new CoffeeService()) {
  return new Hono().route('/api/coffees', createCoffeeRoutes(service))
}

export const coffeeService = new CoffeeService()
export const app = createApp(coffeeService)
export type AppType = typeof app
