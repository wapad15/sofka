import { APIResponse } from "@playwright/test";
import { Task, Actor } from "../../screenplay/Actor";
import { PetstoreActor } from "../PetstoreActor";

/*
  Task: Consultar una orden de compra por ID en Petstore.
 */
export class GetOrderById implements Task<APIResponse> {
  private readonly orderId: number;

  private constructor(orderId: number) {
    this.orderId = orderId;
  }

  static withId(orderId: number): GetOrderById {
    return new GetOrderById(orderId);
  }

  async performAs(actor: Actor): Promise<APIResponse> {
    const petstoreActor = actor as PetstoreActor;
    const api = petstoreActor.abilityToCallApi();

    const url = `${petstoreActor.baseUrl()}/store/order/${this.orderId}`;
    const response = await api.get(url);
    return response;
  }
}
