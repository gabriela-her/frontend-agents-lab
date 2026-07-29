# Skill: pr-creator
## Descripción
Automatiza la creación de Pull Requests con descripción estandarizada.

## Cuándo usarla
Cuando el usuario diga "crea un PR" o "abre pull request".

## Pasos
1. Verificar que hay cambios committed en una rama distinta a main
2. Usar GitHub MCP para crear el PR con esta estructura de descripción:
   - ## ¿Qué hace este PR?
   - ## Componentes afectados
   - ## Capturas / ejemplos
   - ## Checklist
3. Asignar el PR a gabriela-her
4. Añadir label: `agent-generated`

## Restricciones
- NUNCA crear PR directamente hacia main sin revisión humana
- SIEMPRE incluir descripción, no dejar el campo vacío