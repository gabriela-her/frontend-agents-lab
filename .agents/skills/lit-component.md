# Skill: lit-component-generator
## Descripción
Genera la estructura base de un componente LitElement con TypeScript.

## Cuándo usarla
Cuando el usuario diga "crea un componente" o "nuevo componente LitElement".

## Pasos
1. Crear carpeta en `src/components/<nombre>/`
2. Crear `<nombre>.ts` con la estructura LitElement base
3. Incluir props tipadas con TypeScript
4. Añadir JSDoc a cada prop
5. Crear rama `feat/<nombre>-component`
6. Hacer commit con mensaje: `feat: add <nombre> component`
7. Abrir PR hacia main

## Plantilla base
```typescript
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('<TAG_NAME>')
export class <ClassName> extends LitElement {
  @property({ type: String }) variant: 'default' | 'variant2' = 'default';
  
  render() {
    return html`...`;
  }
}
```