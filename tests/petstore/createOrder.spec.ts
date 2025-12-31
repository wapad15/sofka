import { test, expect } from "@playwright/test";
import { PetstoreActor } from "../../src/petstore/PetstoreActor";
import { CreateOrder } from "../../src/petstore/tasks/CreateOrder";
import { GetOrderById } from "../../src/petstore/tasks/GetOrderById";

test.describe("Petstore - Create order", () => {

  // ---------- ESCENARIO 1: Flujo exitoso ----------
  test("Given valid order data, When I create the order, Then the API returns 200 and I can get it by ID", async ({ request }) => {
    const actor = new PetstoreActor(request);

    const orderPayload = {
      id: Date.now(),   // ID único para evitar error
      petId: 5,
      quantity: 1,
      status: "placed",
      complete: true
    };

    // Creación de una orden válida
    const createResponse = await actor.attemptsTo(
      CreateOrder.withData(orderPayload)
    );
    expect(createResponse.status()).toBe(200);

    // Consulta de la orden recién creada
    const getResponse = await actor.attemptsTo(
      GetOrderById.withId(orderPayload.id)
    );
    expect(getResponse.status()).toBe(200);

    const body = await getResponse.json();

    // Validaciones básicas del objeto recibido
    expect(body.id).toBe(orderPayload.id);
    expect(body.status).toBe("placed");
    expect(body.quantity).toBe(1);
    expect(body).toHaveProperty("petId");
  });


  // ---------- ESCENARIO 2: Body vacío (observamos que el api responde 200 aun con valor vacio y se procede a trabahar con ese comportamiento) ----------
  test("Given an empty body, When I create the order, Then the API returns 200 and uses default values", async ({ request }) => {
    const actor = new PetstoreActor(request);

    const emptyPayload = {}; // probado previamente 
    const response = await actor.attemptsTo(
      CreateOrder.withData(emptyPayload as any)
    );

    // Actualmente la API responde 200 aunque el body esté vacío
    expect(response.status()).toBe(200);

    const body = await response.json();

    // Validación según la respuesta vista manualmente
    expect(body).toHaveProperty("id");
    expect(typeof body.id).toBe("number");

    expect(body.petId).toBe(0);
    expect(body.quantity).toBe(0);
    expect(body.complete).toBe(false);
  });


  // ---------- ESCENARIO 3: Datos inválidos ----------
  test("Given invalid order data, When I try to create the order, Then the API returns an error status", async ({ request }) => {
    const actor = new PetstoreActor(request);

    const invalidOrder = {
      id: "abc123",     // debería ser numérico
      petId: "X",       // valor inválido
      quantity: -10,    // cantidad fuera de rango
      status: 123,      // tipo no permitido
      complete: "true"  // tipo incorrecto
    };

    const response = await actor.attemptsTo(
      CreateOrder.withData(invalidOrder as any)
    );

    // Pendiente ajustar según código real retornado
    expect(response.status()).toBe(500);
  });

});
