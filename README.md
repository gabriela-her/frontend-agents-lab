# Frontend Agents Lab - Moon Design System

Este repositorio contiene un laboratorio de desarrollo de componentes web premium utilizando el framework Lit y TypeScript, integrando flujos de trabajo guiados por agentes de Inteligencia Artificial y especificaciones de diseño basadas en Figma.

## Descripción del Proyecto

El objetivo es experimentar con la creación de un sistema de diseño modular y adaptable (Moon Design System). El proyecto incluye un showroom interactivo donde se pueden visualizar las distintas variantes de los componentes y comparar cómo evoluciona un componente base frente a una versión alineada con especificaciones de Figma.

---

## Stack Tecnológico

El proyecto está construido sobre las siguientes tecnologías y herramientas:
- **Antigravity**: El asistente de desarrollo basado en IA (Gemini) utilizado para la automatización, generación de componentes, configuración del entorno y control del flujo de trabajo.
- **LitElement**: Librería ligera y rápida para la creación de Web Components nativos.
- **TypeScript**: Superset de JavaScript que añade tipado estático para garantizar la robustez del código.
- **Vite**: Bundler rápido y moderno para el desarrollo frontend.
- **Figma MCP**: Model Context Protocol utilizado para la integración y lectura en tiempo real de los frames y tokens de diseño directamente desde Figma.

---

## Cómo Instalar y Ejecutar

### Requisitos Previos
- Node.js (v18 o superior)
- npm o yarn

### Pasos de Instalación
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/gabriela-her/frontend-agents-lab.git
   cd frontend-agents-lab
   ```
2. Instalar las dependencias:
   ```bash
   npm install
   ```

### Ejecución en Modo Desarrollo
Para iniciar el servidor de desarrollo local y ver el showroom en tu navegador:
```bash
npm run dev
```

### Compilación para Producción
Para compilar y empaquetar el proyecto:
```bash
npm run build
```

---

## Lista de Componentes y Props

### 1. Card Original (`<my-card>`)
Ubicación: `src/components/card/card.ts`
Un componente de tarjeta premium genérico con micro-animaciones en hover y sombreado moderno.

| Prop | Tipo | Opcional | Descripción |
| :--- | :--- | :---: | :--- |
| `title` | `string` | No | Título principal de la tarjeta. |
| `description` | `string` | No | Texto descriptivo de la tarjeta. |
| `imageUrl` | `string` | Sí | URL opcional para mostrar una imagen en el top. |
| `variant` | `'default' \| 'highlighted' \| 'compact'` | No (Default: `'default'`) | Estilo visual de la tarjeta. |

### 2. Card Figma (`<my-card-figma>`)
Ubicación: `src/components/card/card-figma.ts`
Tarjeta vertical basada estrictamente en los tokens del Moon Design System extraídos de Figma.

| Prop | Tipo | Opcional | Descripción |
| :--- | :--- | :---: | :--- |
| `headline` | `string` | Sí | Categoría o encabezado corto ubicado en el top de la tarjeta. |
| `title` | `string` | No | Título de la tarjeta. |
| `description` | `string` | No | Cuerpo del texto. |
| `imageUrl` | `string` | Sí | URL opcional de la ilustración. |
| `variant` | `'default' \| 'light'` | No (Default: `'default'`) | Selector de tema (Dark o Light). |

### 3. Navbar Figma (`<my-navbar>`)
Ubicación: `src/components/navbar/navbar.ts`
Barra de navegación responsiva compatible con dispositivos móviles, con acciones configuradas y switch de tema.

| Prop | Tipo | Opcional | Descripción |
| :--- | :--- | :---: | :--- |
| `logoText` | `string` | No (Default: `'Moon'`) | Texto identificador del logo. |
| `activeTab` | `string` | No (Default: `'Music'`) | Pestaña actualmente activa. |
| `variant` | `'default' \| 'light'` | No (Default: `'default'`) | Estilo visual (Dark o Light). |

### 4. Modal Figma (`<my-modal>`)
Ubicación: `src/components/modal/modal.ts`
Ventana de diálogo modal con animaciones suaves de entrada y salida, overlay de fondo y botones de acción.

| Prop | Tipo | Opcional | Descripción |
| :--- | :--- | :---: | :--- |
| `title` | `string` | No | Título mostrado en la cabecera. |
| `open` | `boolean` | No (Default: `false`) | Control de visibilidad del modal (abierto/cerrado). |
| `variant` | `'default' \| 'light'` | No (Default: `'default'`) | Estilo visual (Dark o Light). |

---

## Comparativa: Sin Figma vs Con Figma

El showroom permite contrastar visualmente el impacto de integrar tokens y layouts específicos de diseño extraídos mediante Figma MCP. A continuación se detallan las diferencias clave:

| Aspecto | Sin Figma (`<my-card>`) | Con Figma (`<my-card-figma>`) |
| :--- | :--- | :--- |
| **Colores** | Tonos aproximados en HSL o CSS standard (`#6366f1` / `#a855f7`) | Colores corporativos exactos de la paleta Moon (`#2a2a3a` / `#414150` / `#666bd3`) |
| **Bordes y Radios** | Radios genéricos o estimados libremente (`16px`) | Radios estandarizados y fieles a Figma (`12px` / `8px`) |
| **Tipografía** | Outfit/Inter estándar con jerarquías estimadas (`1.35rem` / `0.95rem`) | Tamaños de fuente y pesos exactos (`24px` para título, `17px` para cuerpo, `15px` para botones) |
| **Espaciados** | Margen/Padding estimados por el desarrollador (`24px`) | Valores de Auto Layout aplicados de manera exacta (`20px` gap de tarjeta, `20px 24px` padding) |
| **Estructura** | Unificada y minimalista (un solo bloque de texto) | Estructura jerárquica con subtítulo/headline superior independiente |

---

## Skills del Agente

Para automatizar y dar consistencia al comportamiento del agente de IA, el proyecto implementa capacidades customizadas (Skills) dentro de la carpeta `.agents/skills/`:

1. **`lit-component-generator`** (definido en [lit-component.md](file:///.agents/skills/lit-component.md)): Guía al agente para estructurar correctamente nuevos componentes LitElement (JSDoc, tipados) y configurar automáticamente sus correspondientes flujos de ramas y commits.
2. **`pr-creator`** (definido en [pr-creator.md](file:///.agents/skills/pr-creator.md)): Estandariza la creación de Pull Requests mediante plantillas descriptivas de cambios y asignaciones automáticas de revisores en GitHub.

---

## Seguridad y Permisos

El repositorio sigue mejores prácticas de seguridad para el uso de agentes autónomos y acceso a servicios remotos:
- **Tokens Fine-grained**: Toda la comunicación con la API de GitHub se realiza mediante tokens de acceso personal con alcance limitado (*fine-grained personal access tokens*), restringiendo las acciones a operaciones de lectura/escritura exclusivas de este repositorio.
- **Control de Entorno**: Las variables y credenciales sensibles (como los tokens de Figma o GitHub) se definen únicamente en entornos locales (`.env` o `.agents/mcp_config.json`) y están estrictamente ignoradas en el `.gitignore`.
- **Reglas de Protección de Rama**: El repositorio cuenta con reglas de protección de rama activas. Está prohibido realizar pushes directos a ramas protegidas (como `main` o `setup/initial`), forzando que todas las integraciones deban completarse mediante Pull Requests revisadas.
- **Sin permisos de administración**: El agente opera sin acceso 
administrativo al repositorio ni permisos destructivos.

---

## Flujo de Trabajo

El desarrollo de este laboratorio se rige bajo las normas establecidas en `AGENTS.md`:

```mermaid
graph TD
    A[Nueva Tarea] --> B[Crear rama: feat/ o docs/ o fix/]
    B --> C[Desarrollo guiado por el Agente AI]
    C --> D[Verificación local de Compilación]
    D --> E[Commit Convencional & Push]
    E --> F[Creación de PR hacia main]
    F --> G[Revisión Humana y Combinación]
```

1. **Rama de Trabajo**: Se crea una rama a partir de `main` con el prefijo `feat/`, `fix/` o `docs/`.
2. **Desarrollo del Agente**: El agente implementa la lógica respetando las restricciones de diseño.
3. **PR Automático**: La tarea se finaliza emitiendo una Pull Request en lugar de hacer merge directo.
4. **Revisión Humana**: Toda integración en `main` debe ser revisada y aprobada por un humano (`gabriela-her`).

---

## Problemas Encontrados y Soluciones

### Limitación de Tokens en el Agente
Durante la ejecución de la tarea del sistema de diseño, **Antigravity agotó tokens a mitad de la tarea**, dejando parte de la implementación inconclusa.
- **Solución**: El flujo de trabajo se completó manualmente en el código por el desarrollador para asegurar que las directrices de Figma y los estilos de los componentes quedaran integrados perfectamente, resolviendo cualquier inconsistencia.

---

## Aprendizajes

1. **Robustez con TypeScript + Lit**: El uso de decoradores y tipado estático facilita la detección temprana de errores de importación y parámetros de componentes antes del empaquetado.
2. **Modularización de Habilidades (Skills)**: Estructurar instrucciones en `.agents/skills` permite estandarizar procesos complejos como el generador de componentes y la estructura base de los PRs para las IAs.
3. **Flujos Colaborativos Seguros**: El cumplimiento estricto de las ramas con prefijos y PRs previene la sobreescritura accidental y facilita la revisión paso a paso de los avances.
