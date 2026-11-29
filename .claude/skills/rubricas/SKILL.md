---
name: rubricas
description: Diseñar, crear o ajustar actividades evaluables y sus rúbricas de Diseño Web II en content/cronograma.js (CRONO_ACTIVIDADES, CRONO_CRITERIOS, CRONO_NIVELES). Úsalo cuando el usuario pida una rúbrica, una actividad nueva, cambiar puntajes o niveles de una evaluación, o revisar que los puntos cuadren con los criterios.
---

# Rúbricas y actividades evaluables (Diseño Web II)

Todas las actividades y rúbricas viven en `content/cronograma.js`. La página y el HTML para Moodle **se generan solos** desde esos datos. Nunca escribas una rúbrica como HTML: edita los datos.

## Piezas del archivo

- **`CRONO_CRITERIOS`**: los 3 criterios de evaluación y su peso (30 + 30 + 40 = 100). Cada actividad apunta a uno con `crit`.
- **`CRONO_NIVELES = [0, 25, 35, 50, 60, 70, 80, 90, 100]`**: los 9 niveles en % de las rúbricas por niveles.
- **`cronoPts(total, pct)`**: convierte un % en puntos. No calcules los puntos a mano en los descriptores.
- **`CRONO_ACTIVIDADES`**: la lista de actividades.

## Campos de una actividad

```js
{
    n: 10, modo: 'individual' | 'grupal', pts: 10, crit: 1, fecha: 'DD/MM/2026', lang: 'js' | 'vue',
    titulo: 'Título corto',
    objetivo: 'Verbo en infinitivo + qué se logra.',
    consigna: ['Paso 1 concreto...', 'Paso 2...'],   // admite <code>
    entregable: ['Un PDF <code>A10_Apellido_Nombre.pdf</code> ...'],
    // y UNO de estos tipos de rúbrica ↓
}
```

## Los 4 tipos de rúbrica (elige el que corresponda)

**1. Actividad corta con checklist** (como A01 a A05, 2 pts). Solo pones `checklist: [...]`. El bloque `forEach` que va después de `CRONO_ACTIVIDADES` añade solo el entregable PDF y la rúbrica de 2 indicadores de 1 pt. Cada ítem del checklist debe ser **verificable mirando el código** ("filter", "Buscador con el evento input"), nunca algo subjetivo.

**2. Indicadores verificables** (como A07 Duolingo):
```js
rubrica: [['Indicador que se comprueba sí/no', 3], ['Otro indicador', 1]]
```
La suma tiene que dar exactamente `pts`.

**3. Escala o fórmula** (como A06 asistencia): `rubrica: [['Sin faltas', 10], ['1 falta (−2)', 8], ...]` con `formula: true` (cabecera Faltas/Nota) o `escala: true` (cabecera XP/Nota).

**4. Por componentes y niveles** (como A08 y A09, los entregables finales):
```js
componentes: [
    { nombre: 'Informe', pts: 15, niveles: [ /* EXACTAMENTE 9 descriptores, del 0 % al 100 % */ ] },
    { nombre: 'Test final', pts: 5, items: [['Indicador', 2], ['Indicador', 1]] }  // componente por indicadores
]
```
La suma de los `pts` de los componentes tiene que dar el `pts` de la actividad.

## Cómo escribir los 9 niveles (tipo 4)

Los descriptores son **acumulativos y observables**, del peor al mejor:

| Índice | % | Patrón del descriptor |
|---|---|---|
| 0 | 0 | "No entrega / no se presenta / copia." |
| 1–2 | 25–35 | Lo mínimo y muy incompleto. |
| 3–4 | 50–60 | Cumple lo básico y le falta una pieza clave concreta. |
| 5 | 70 | Cumple todo lo pedido, con errores menores (formato, APA). |
| 6 | 80 | Completo y coherente: es el nivel "bien hecho". |
| 7 | 90 | "Lo anterior, más..." un plus concreto. |
| 8 | 100 | "Lo anterior, más..." un nivel profesional, que un tercero podría replicar. |

- Cada nivel menciona **evidencias concretas** (endpoints, capturas, Lighthouse ≥ 90, commits de todos) y no adjetivos vagos ("bueno", "adecuado").
- Desde el nivel 7 se empieza con **"Lo anterior, más..."** o **"Lo anterior, y..."**.
- Que sean frases cortas, en tercera persona y en presente ("Presenta", "Responde", "Lee datos").

## Reglas de coherencia (revísalas siempre)

1. La suma de `pts` de las actividades de cada criterio debe dar el `peso` de ese criterio. Lee el `detalle` en `CRONO_CRITERIOS` y actualízalo si cambias algo.
2. Las fechas deben estar dentro del módulo (01/12 al 23/12/2026, de lunes a viernes) y coincidir con lo que dice `act` en `CRONO_DIAS`.
3. El nombre del archivo entregable sigue el patrón `A{nn}_Apellido_Nombre.pdf` (actividades) o `EF{nn}_...` (entregables finales).
4. Las consignas piden cosas que se ven en las unidades U1 a U6 hasta esa fecha.
5. Al terminar, muestra al usuario una tabla resumen: actividad, criterio, puntos y la suma por criterio.

## Verificación

`node -e "eval(require('fs').readFileSync('content/cronograma.js','utf8')+';const t={};CRONO_ACTIVIDADES.forEach(a=>t[a.crit]=(t[a.crit]||0)+a.pts);console.log(t)')"`
Debe imprimir `{ '1': 30, '2': 30, '3': 40 }`. Si Node.js no está instalado, o si el archivo usa el DOM al cargar, suma a mano los `pts` de cada actividad agrupados por `crit` y muestra la cuenta.
