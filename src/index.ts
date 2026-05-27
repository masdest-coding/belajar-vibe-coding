import { Elysia, t } from 'elysia';
import { db } from './db';
import { users } from './db/schema';

const app = new Elysia()
  .get('/', () => ({
    status: 'OK',
    message: 'Elysia server is running and ready!',
    timestamp: new Date().toISOString(),
  }))
  .group('/users', (group) =>
    group
      .get('/', async () => {
        try {
          const allUsers = await db.select().from(users);
          return {
            success: true,
            data: allUsers,
          };
        } catch (error: any) {
          return {
            success: false,
            message: 'Failed to fetch users',
            error: error.message,
          };
        }
      })
      .post(
        '/',
        async ({ body }) => {
          try {
            await db.insert(users).values({
              name: body.name,
              email: body.email,
            });
            return {
              success: true,
              message: 'User created successfully',
            };
          } catch (error: any) {
            return {
              success: false,
              message: 'Failed to create user',
              error: error.message,
            };
          }
        },
        {
          body: t.Object({
            name: t.String(),
            email: t.String(),
          }),
        }
      )
  )
  .listen(3000);

console.log(
  `🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`
);
