import { APIRequestContext } from "@playwright/test";
import { Actor } from "../screenplay/Actor";

export class PetstoreActor extends Actor {
  constructor(api: APIRequestContext) {
    super("Cliente Petstore", api);
  }

  baseUrl(): string {
    return "https://petstore.swagger.io/v2"; // la API REST DE PETSTORE
  }
}
