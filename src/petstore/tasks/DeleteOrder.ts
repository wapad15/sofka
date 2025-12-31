import { APIResponse } from "@playwright/test";
import { Task, Actor } from "../../screenplay/Actor";
import { PetstoreActor } from "../PetstoreActor";

/*
  Task: Eliminar una orden de compra en Petstore.
 */
export class DeleteOrder implements Task<APIResponse> {
  private readonly orderId: number;

  private constructor(orderId: number) {
    this.orderId = orderId;
  }

  static withId(orderId: number): DeleteOrder {
    return new DeleteOrder(orderId);
  }

  async performAs(actor: Actor): Promise<APIResponse> {
    const petstoreActor = actor as PetstoreActor;
    const api = petstoreActor.abilityToCallApi();

    const url = `${petstoreActor.baseUrl()}/store/order/${this.orderId}`;
    const response = await api.delete(url);
    return response;
  }
}
