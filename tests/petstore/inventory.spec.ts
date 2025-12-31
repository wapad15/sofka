import { test, expect } from "@playwright/test";
import { PetstoreActor } from "../../src/petstore/PetstoreActor";
import { GetInventory } from "../../src/petstore/tasks/GetInventory";

test.describe("Petstore - Inventory reporting", () => {

  // ---------- ESCENARIO ÚNICO: Consulta exitosa ----------
  test("Given the store has registered orders, When I request the inventory, Then the API returns HTTP 200 and inventory data", async ({ request }) => {
    const actor = new PetstoreActor(request);

    // Consulta directa al endpoint /store/inventory
    const response = await actor.attemptsTo(
      GetInventory.all()
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    /*
      La API devuelve un objeto JSON con estados de orden como claves
      y cantidades disponibles como valores.
    */

    expect(typeof body).toBe("object");

    // Validamos estructura mínima esperada
    const keys = Object.keys(body);
    expect(keys.length).toBeGreaterThan(0); // debe haber al menos un estado registrado

    // Tomamos una clave cualquiera y confirmamos que el valor sea numérico
    const firstKey = keys[0];
    expect(typeof body[firstKey]).toBe("number");
  });

});
