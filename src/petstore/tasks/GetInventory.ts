import { APIResponse } from "@playwright/test";
import { Task, Actor } from "../../screenplay/Actor";
import { PetstoreActor } from "../PetstoreActor";

/*
  Task: Consultar el inventario de ventas en Petstore.
 */
export class GetInventory implements Task<APIResponse> {
  static all(): GetInventory {
    return new GetInventory();
  }

  async performAs(actor: Actor): Promise<APIResponse> {
    const petstoreActor = actor as PetstoreActor;
    const api = petstoreActor.abilityToCallApi();

    const url = `${petstoreActor.baseUrl()}/store/inventory`;
    const response = await api.get(url);
    return response;
  }
}
