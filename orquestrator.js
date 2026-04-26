const Groq = require("groq-sdk");
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Inicialización de Groq
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// Función core para interactuar con la IA
async function askGroq(role, prompt) {
    const res = await groq.chat.completions.create({
        messages: [
            { role: "system", content: role },
            { role: "user", content: prompt }
        ],
        model: "llama-3.3-70b-versatile",
        temperature: 0.2
    });
    return res.choices[0].message.content;
}

async function startForge(marketTopic) {
    console.log(`\n🚀 [FORGE CLAW] Iniciando Fábrica Autónoma para: ${marketTopic}\n`);

    // Normalizar el nombre para la carpeta y Vercel
    const folderName = marketTopic.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase().replace(/-+/g, '-');
    const projectPath = path.join(__dirname, 'projects', folderName);
    execSync(`mkdir -p ${projectPath}`);

    try {
        // --- NODO 1: SCOUT (RESEARCH OPERATIVO) ---
        console.log("🔬 Nodo 1: Ejecutando Deep Research de Mercado...");
        const research = await askGroq(
            "Eres un experto en Market Intelligence Operativa e Innovación en Latinoamérica.",
            `Analiza una solución para: ${marketTopic}.
Identifica el problema real u oportunidad de mercado.
Menciona competidores actuales o formas tradicionales de resolverlo y define un Diferenciador Técnico clave.
Devuelve el reporte en formato Markdown.`
        );
        fs.writeFileSync(path.join(projectPath, 'research.md'), research);

        // --- NODO 2: ARCHITECT (ESTRATEGIA) ---
        console.log("📊 Nodo 2: Diseñando Estrategia de Producto...");
        const report = await askGroq(
            "Eres un Product Manager Senior.",
            `Basado en este research: ${research}.
Diseña la propuesta de valor para una plataforma SaaS. Define:
1. La solución central (Qué hace).
2. Tres funcionalidades clave.
3. El beneficio principal para el usuario.
Devuelve la estrategia en formato Markdown estructurado.`
        );
        fs.writeFileSync(path.join(projectPath, 'report.md'), report);

        // --- NODO 3: ENGINEER (UI BUILDER - LANDING PAGE) ---
        console.log("🏗️ Nodo 3: Construyendo la Landing Page UI/UX...");
        const appCodeResponse = await askGroq(
            "Eres un Senior Frontend Engineer y UI/UX Designer experto en conversiones.",
            `Diseña el HTML interior (solo el <body>) de una Landing Page para: ${marketTopic}.
CONTEXTO DE NEGOCIO: ${report}.

REGLAS ESTÉTICAS (Minimalista Light Mode):
- Usa clases de Tailwind CSS y componentes limpios de DaisyUI.
- Fondo blanco (bg-white) y texto oscuro elegante (text-slate-900).
- Usa iconos llamando a: <i data-lucide="nombre-icono"></i>
- Usa imágenes de Unsplash con origen: https://source.unsplash.com/random/800x600/?keyword

ESTRUCTURA OBLIGATORIA (PRIORIDAD AL HEADER Y HERO):
1. HEADER: Barra de navegación pegajosa (sticky), logo minimalista a la izquierda, botones 'Login' y 'Empezar' a la derecha.
2. HERO SECTION: Gigante, con un titular masivo (H1) que venda el beneficio principal, subtítulo claro, y dos botones Call To Action (Primario y Secundario). Centrado o dividido al 50% con una imagen potente.
3. PROBLEMA VS SOLUCIÓN: Sección limpia de 3 columnas explicando cómo funciona.
4. FOOTER: Sencillo y elegante.

IMPORTANTE: Devuelve SOLO el código HTML interior. Cero explicaciones, cero markdown extra.`
        );

        // Limpieza de etiquetas markdown si la IA las añade
        const cleanCode = appCodeResponse.replace(/```html/i, "").replace(/```/g, "").trim();

        // --- INYECTOR MAESTRO DE ESTILOS (LIGHT MODE) ---
        const finalHTML = `
<!DOCTYPE html>
<html lang="es" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${marketTopic} - Plataforma Oficial</title>
<script src="https://cdn.tailwindcss.com"></script>