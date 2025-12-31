import { APIResponse } from "@playwright/test";
import { Task, Actor } from "../../screenplay/Actor";
import { PetstoreActor } from "../PetstoreActor";

export class CreateOrder implements Task<APIResponse> {
  private readonly body: any;

  private constructor(body: any) {
    this.body = body;
  }

  static withData(data: any): CreateOrder {
    return new CreateOrder(data);
  }

  async performAs(actor: Actor): Promise<APIResponse> {
    const petstoreActor = actor as PetstoreActor;
    const api = petstoreActor.abilityToCallApi();

    const url = `${petstoreActor.baseUrl()}/store/order`;
    const response = await api.post(url, { data: this.body });
    return response;
  }
}
