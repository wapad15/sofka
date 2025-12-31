import { test, expect } from "@playwright/test";
import { PetstoreActor } from "../../src/petstore/PetstoreActor";
import { CreateOrder } from "../../src/petstore/tasks/CreateOrder";
import { GetOrderById } from "../../src/petstore/tasks/GetOrderById";
import { DeleteOrder } from "../../src/petstore/tasks/DeleteOrder";

test.describe("Petstore - Delete order", () => {

  // ---------- ESCENARIO 1: Flujo exitoso ----------
  test("Given an existing order, When I delete it, Then it should not be found anymore", async ({ request }) => {
    const actor = new PetstoreActor(request);

    // Orden creada para la prueba (controlamos el ID)
    const orderPayload = {
      id: Date.now(),
      petId: 10,
      quantity: 2,
      status: "placed",
      complete: true
    };

    const createResponse = await actor.attemptsTo(
      CreateOrder.withData(orderPayload)
    );
    expect(createResponse.status()).toBe(200);

    // Eliminación de la orden creada
    const deleteResponse = await actor.attemptsTo(
      DeleteOrder.withId(orderPayload.id)
    );
    expect([200, 204]).toContain(deleteResponse.status()); // la API admite ambos códigos

    // Verificación: la consulta debe devolver que ya no existe
    const getResponse = await actor.attemptsTo(
      GetOrderById.withId(orderPayload.id)
    );

    expect(getResponse.status()).toBe(404);
  });


  // ---------- ESCENARIO 2: Eliminar una orden que no existe ----------
  test("Given a non-existing order ID, When I try to delete it, Then the API returns 200 or 404", async ({ request }) => {
    const actor = new PetstoreActor(request);

    // ID queno exista
    const nonExistingId = 999999999999;

    const response = await actor.attemptsTo(
      DeleteOrder.withId(nonExistingId)
    );

    // Petstore permite ambas respuestas dependiendo de disponibilidad
    expect([200, 404]).toContain(response.status());
  });


  // ---------- ESCENARIO 3: ID con formato inválido ----------
  test("Given an invalid ID format, When I try to delete the order, Then the API should return an error", async ({ request }) => {
    const actor = new PetstoreActor(request);

    // ID no numérico
    const invalidId = "abc123" as unknown as number;

    const response = await actor.attemptsTo(
      DeleteOrder.withId(invalidId)
    );

    // Falta confirmar cuál devuelve realmente Petstore
    expect(response.status()).toBe(404);
  });

});
