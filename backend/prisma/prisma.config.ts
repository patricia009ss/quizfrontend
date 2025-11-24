
import 'dotenv/config'
import { defineConfig, env } from 'prisma/config'

export default defineConfig({
    schema: 'prisma/schema.prisma',
    migrations: {
        path: 'prisma/migrations',
    },
    datasource: {
        // Hapus penugasan, cukup panggil nama variabelnya: 'DATABASE_URL'
        url: env('DATABASE_URL'), 
    },
})