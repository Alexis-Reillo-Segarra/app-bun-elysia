import { Elysia } from "elysia";
import { openapi } from "@elysiajs/openapi";
import { auth } from "./modules/auth"

const app = new Elysia()
  .use(openapi(
    {
      path: "/docs"
    }
  ))
  .use(auth)
  .get("/", () => "Hello Elysia")

  .listen(process.env.PORT || 3000);

console.log(
  `🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`
);
