# Automatización de pruebas API con Playwright (Prueba técnica Sofka)

Este proyecto contiene la automatización de los servicios API del sitio Petstore usando Playwright con TypeScript.  
El objetivo principal es demostrar enfoque técnico, buenas prácticas, estructura clara y diseño orientado a reutilización de código (Screenplay Pattern).  

El framework permite crear, consultar, eliminar órdenes y validar inventario.  
Se incluyen escenarios positivos, negativos y alternativos para cubrir un comportamiento realista del servicio.

---

## Tecnologías utilizadas

- Playwright (modo API)
- TypeScript
- Patrón Screenplay (Actor + Tasks + Ability)
- Reporter HTML nativo de Playwright

---

## Estructura del proyecto
src/petstore
├ abilities.ts
├ PetstoreActor.ts
└ tasks
CreateOrder.ts
GetOrderById.ts
DeleteOrder.ts
Inventory.ts

tests/petstore
├ createOrder.spec.ts
├ getOrderById.spec.ts
├ deleteOrder.spec.ts
└ inventory.spec.ts

playwright.config.ts
package.json
README.md

Cada test usa el Actor para interactuar con la API ejecutando tareas definidas en la carpeta "tasks".  
Esto mantiene el código limpio y permite escalar sin tener que repetir lógica.

---

## Instalación

Clonar el repositorio y posicionarse en la carpeta del proyecto.
    - npm install
    - npx playwright install

---

## Ejecutar pruebas

Todas las pruebas:
    - npx playwright test

Una prueba en particular:
    - npx playwright test tests/petstore/getOrderById.spec.ts



## Generar y abrir reporte HTML:
    - npx playwright show-report



---

## Casos automatizados incluidos

### Crear orden
- Orden válida, debe crearse y consultarse con éxito.
- Body vacío, la API responde 200 y genera valores por defecto.
- Datos inválidos, respuesta esperada entre 400 y 500 según validación del servicio.

### Consultar orden
- Orden existente (la crea el mismo test antes de consultar).
- Orden que no existe.
- ID no numérico.

### Eliminar orden
- Eliminación de orden creada previamente dentro del test.
- Intento de eliminar orden inexistente.
- intento de eliminar orden con id alfanumerico

### Inventario
- Validación de respuesta y estructura básica esperada.

---

## Notas técnicas del diseño

- Se implementó Screenplay para separar responsabilidades.
- Las tareas permiten reutilizar la lógica en cualquier otro test.
- Los datos se generan dinámicamente usando timestamps para evitar colisiones de IDs.
- Se mantuvo una codificación sencilla pero ordenada, pensando en escalabilidad futura.

---

## Posibles extensiones futuras

- Integración con Cucumber para manejar archivos .feature
- Reportes con Allure
- Variables de ambiente y configuración por entorno
- CI/CD en GitHub Actions o GitLab si se requiere

---

El proyecto está listo para ejecutarse y evaluarse.  
El código funciona, es legible, mantenible y cumple con los requisitos del reto técnico.
