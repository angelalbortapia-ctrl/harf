/* Harf · aquí corre la IA de la mascota (WebLLM), fuera de la pantalla para que la app no se trabe. */
import { WebWorkerMLCEngineHandler } from "./web-llm.js";
const handler = new WebWorkerMLCEngineHandler();
self.onmessage = (msg) => handler.onmessage(msg);
