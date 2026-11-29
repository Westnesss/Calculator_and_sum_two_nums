import { z } from "zod";

export const POST_URL = "https://jsonplaceholder.typicode.com/posts";

export const FORM_DEFAULTS = {
  simpleText: "",
  webUrl: "",
  multilineText: "",
  technology: "",
  tools: [],
  browser: "",
  interests: ["web"],
  workMode: "remoto",
  eventDate: "",
  extraNumber: 10,
  volumeRange: 50
};

export const TECH_GROUPS = [
  { label: "Frontend", items: [["html", "HTML5 / CSS3"], ["react", "React"], ["angular", "Angular"]] },
  { label: "Backend", items: [["java", "Java / Spring Boot"], ["python", "Python"], ["node", "Node.js"]] }
];

export const TOOLS = [["docker", "Docker"], ["git", "Git / GitHub"], ["aws", "AWS Cloud"], ["postgres", "PostgreSQL"]];

export const CHECKLIST_OPTIONS = [
  { value: "web", label: "Desarrollo Web" },
  { value: "cloud", label: "Cloud Computing" },
  { value: "bi", label: "Business Intelligence" }
];

export const WORK_MODE_OPTIONS = [
  { value: "remoto", label: "Remoto" },
  { value: "hibrido", label: "Híbrido" },
  { value: "presencial", label: "Presencial" }
];

export const BROWSER_OPTIONS = ["Google Chrome", "Mozilla Firefox", "Microsoft Edge"];

export const formularioSchema = z.object({
  simpleText: z.string().trim().min(2, "Ingresa al menos 2 caracteres"),
  webUrl: z.string().trim().url("Ingresa una URL válida (ej. https://ejemplo.com)").or(z.literal("")),
  multilineText: z.string().trim().min(5, "Ingresa al menos 5 caracteres"),
  technology: z.string().min(1, "Selecciona una opción"),
  tools: z.array(z.string()).optional(),
  browser: z.string().min(1, "Selecciona o escribe un navegador"),
  interests: z.array(z.string()).min(1, "Selecciona al menos un interés"),
  workMode: z.enum(["remoto", "hibrido", "presencial"]),
  eventDate: z.string().min(1, "Selecciona una fecha válida"),
  extraNumber: z.coerce.number().min(0, "Debe ser mayor o igual a 0"),
  volumeRange: z.coerce.number().min(0).max(100)
});
