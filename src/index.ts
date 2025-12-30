import { Elysia } from "elysia";
import { openapi } from "@elysiajs/openapi"

const app = new Elysia()
  .use(openapi(
    {
      path: "/docs"
    }
  ))
  .get("/", () => "Hello Elysia")

  .listen(process.env.PORT || 3000);

console.log(
  `🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`
);
