import { test, expect } from "@playwright/test";
import { PetstoreActor } from "../../src/petstore/PetstoreActor";
import { GetOrderById } from "../../src/petstore/tasks/GetOrderById";
import { CreateOrder } from "../../src/petstore/tasks/CreateOrder";

test.describe("Petstore - Get order by ID", () => {

  // ---------- ESCENARIO 1: Consulta exitosa ----------
  test("Given an existing order, When I request it by ID, Then the API returns 200 and correct data", async ({ request }) => {
    const actor = new PetstoreActor(request);

    const orderPayload = {
      id: Date.now(),      // ID generado para asegurar el id
      petId: 99,
      quantity: 3,
      status: "placed",
      complete: true
    };

    // Creación previa de la orden para poder consultarla
    const createResponse = await actor.attemptsTo(
      CreateOrder.withData(orderPayload)
    );
    expect(createResponse.status()).toBe(200);

    // Consulta por ID
    const response = await actor.attemptsTo(
      GetOrderById.withId(orderPayload.id)
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    // Validaciones de respuesta
    expect(body.id).toBe(orderPayload.id);
    expect(body.status).toBe(orderPayload.status);
    expect(body.quantity).toBe(orderPayload.quantity);
    expect(body).toHaveProperty("petId");
  });


  // ---------- ESCENARIO 2: ID inexistente ----------
  test("Given a non-existing order ID, When I request it, Then the API returns 404", async ({ request }) => {
    const actor = new PetstoreActor(request);

    const nonExistingId = 999999999999; // ID improbable de existir

    const response = await actor.attemptsTo(
      GetOrderById.withId(nonExistingId)
    );

    expect(response.status()).toBe(404);
  });


  // ---------- ESCENARIO 3: Formato inválido de ID ----------
  test("Given an invalid ID format, When I try to request it, Then the API returns 404", async ({ request }) => {
    const actor = new PetstoreActor(request);

    const invalidId = "abc123" as unknown as number;

    const response = await actor.attemptsTo(
      GetOrderById.withId(invalidId)
    );

    // Confirmado manualmente → retorna 404
    expect(response.status()).toBe(404);
  });

});
