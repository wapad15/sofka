import { APIRequestContext } from "@playwright/test";

export interface Task<R = any> {
  performAs(actor: Actor): Promise<R>;
}

/*
  Actor usado en el patrón Screenplay.
  Actor sabra "cómo" llamar la API
  y las Tasks describen "qué" hace el Actor en cada caso.
 */
export class Actor {
  public readonly name: string;
  private readonly api: APIRequestContext;

  constructor(name: string, api: APIRequestContext) {
    this.name = name;
    this.api = api;
  }

  
   // hacer llamadas a la API.
   
  abilityToCallApi(): APIRequestContext {
    return this.api;
  }

  /*
   Ejecuta una o varias tareas en secuencia.
   Devuelve el resultado de la última tarea ejecutada.
   */
  async attemptsTo<R>(...tasks: Task<R>[]): Promise<R> {
    let result: unknown;

    for (const task of tasks) {
      result = await task.performAs(this);
    }

    return result as R;
  }
}
