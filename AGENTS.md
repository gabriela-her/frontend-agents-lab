# Normas de Trabajo para los Agentes

A continuación se detallan las reglas de desarrollo y flujos de trabajo que todos los agentes deben seguir estrictamente:

- **Nunca hacer push directo a main**: Todos los desarrollos se deben realizar en ramas de trabajo y fusionarse mediante Pull Requests.
- **Nunca ejecutar comandos destructivos sin confirmación**: Cualquier acción que pueda eliminar o corromper datos o configuraciones debe solicitar confirmación previa del usuario.
- **Nunca exponer tokens en el código**: Las credenciales, tokens y llaves de API deben ser gestionados a través de variables de entorno o de configuración seguras, nunca expuestos en el código fuente.
- **Todas las ramas con prefijo feat/, fix/ o docs/**: Para mantener el orden del repositorio, las ramas de desarrollo deben iniciar con una de estas categorías de cambio.
- **Cada tarea termina en un PR, no en merge directo**: Todo flujo de trabajo completado debe proponerse en un Pull Request, nunca integrarse directamente.
- **Componentes en `src/components/<nombre>/<nombre>.ts`**: Todos los componentes nuevos deben estructurarse en esta ubicación modular.
- **Cada componente con JSDoc y al menos 2 variantes**: El código de cada componente debe incluir documentación estructurada JSDoc detallando su comportamiento y parámetros, y ofrecer al menos 2 variantes/estados configurables.
