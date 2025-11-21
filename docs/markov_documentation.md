# Documentación: Proceso de Cadenas de Markov

Este documento explica en detalle dónde y cómo se realiza el proceso de Cadenas de Markov en este proyecto.

**Resumen rápido**
- Componentes principales: `js/markov.js` (implementación genérica de Markov), `js/football.js` (adaptación específica para fútbol), `js/app.js` (orquesta la carga de datos, entrenamiento y uso del modelo en la UI).
- Flujo de datos: partidos históricos -> `FootballMarkov.addMatchData()` -> `teamModels[].historicalData` -> `MarkovChain.train()` -> `transitionMatrix` -> `predictNextState()` usado en `predictMatch()` y en simulaciones.

**Archivos clave**
- `js/markov.js` — Clase `MarkovChain`:
  - Implementa la matriz de transición, entrenamiento (`train`), normalización (`normalizeMatrixFast`), predicción de siguiente estado (`predictNextState`), simulación de secuencia (`simulateSequence`), export/import del modelo y métricas de calidad.
- `js/football.js` — Clase `FootballMarkov`:
  - Gestiona modelos por equipo (`teamModels[team].markov`), historial de resultados (`historicalData`), entrenamiento masivo (`trainAllModels`), predicción de partido (`predictMatch`) y simulación de torneo (`simulateTournament`).
- `js/app.js` — `PredictiveCupApp`:
  - Carga datos (ej.: `loadOptimizedData()`), instancia `FootballMarkov`, agrega partidos con `addMatchData`, entrena (`trainModel()`), y usa predicciones para actualizar la UI (`simulateMatch()`, `simulateWorldCup()`, `updateMatrixExample()`).

**Detalle: `MarkovChain` (API y propósito)**
- constructor(states)
  - `states`: array de etiquetas de estados (ej. `['V','E','D']`). Inicializa `transitionMatrix` con ceros.
- initializeMatrix()
  - Construye estructura { from: { to: 0, ... }, ... }.
- train(sequence)
  - `sequence`: array de estados históricos (p. ej. `['V','E','V','D', ...]`). Cuenta transiciones, normaliza y marca `trained = true`.
  - Maneja secuencias insuficientes con warnings.
- normalizeMatrixFast()
  - Convierte conteos a probabilidades; si una fila tiene suma 0, asigna distribución uniforme.
- predictNextState(currentState)
  - Devuelve siguiente estado muestreando según la fila de probabilidades. Si no entrenado o estado desconocido, devuelve un estado aleatorio.
- simulateSequence(startState, length)
  - Genera una secuencia de longitud `length` a partir de `startState` usando `predictNextState` iterativamente.
- getTransitionMatrix()
  - Devuelve la matriz actual (o matriz por defecto si no entrenado).
- getModelQuality()
  - Mide incertidumbre media por estado y devuelve una interpretación (Excelente/Buena/Regular/Pobre).
- exportModel() / importModel(modelData)
  - Para serializar / deserializar modelos entrenados.

**Detalle: `FootballMarkov` (API y propósito)**
- constructor(teams)
  - `teams`: array de nombres. Inicializa `teamModels[team] = { markov: new MarkovChain(states), historicalData: [], lastMatches: [], ... }`.
- addMatchData(homeTeam, awayTeam, result)
  - Añade resultado (`'V'|'E'|'D'`) al historial de ambos equipos (con `invertResult` para el visitante). Actualiza `lastMatches` y `performanceScore`.
- trainAllModels()
  - Llama `model.markov.train(model.historicalData)` para todos los equipos con suficientes datos.
- predictMatch(homeTeam, awayTeam, simulations = 5000)
  - Simula `simulations` partidos combinando predicciones de equipo (`predictTeamNextResultOptimized`) y una función de combinación (`combinePredictionsOptimized`) que tiene en cuenta performance y ranking.
  - Usa `predictionCache` para acelerar llamadas repetidas.
- predictTeamNextResultOptimized(team)
  - Toma el último estado (`historicalData`) y usa `model.markov.predictNextState(lastState)`.
- combinePredictionsOptimized(...)
  - Combina predicciones del local y visitante, aplica ventaja local, ranking y performance; normaliza y muestrea un resultado.
- simulateTournament(groups, simulations)
  - Ejecuta muchas iteraciones de una simulación rápida de torneo para calcular probabilidades de campeonato, semifinal, etc.
- getTeamMatrix(team)
  - Solicita la matriz de transición `model.markov.getTransitionMatrix()` y valida su integridad; si no hay datos suficientes devuelve `getDefaultMatrix()`.

**Diagrama de flujo (alto nivel)**
1. `PredictiveCupApp` inicializa `FootballMarkov` con la lista de equipos.
2. `PredictiveCupApp.loadOptimizedData()` o `addMultipleMatches()` ingresa partidos históricos.
3. Por cada partido: `FootballMarkov.addMatchData()` actualiza `teamModels[team].historicalData`.
4. `FootballMarkov.trainAllModels()` entrena cada `MarkovChain` con su `historicalData`.
5. Para predecir un partido: `PredictiveCupApp.simulateMatch()` llama `FootballMarkov.predictMatch()`.
6. `predictMatch()` usa `predictTeamNextResultOptimized()` que delega a `MarkovChain.predictNextState()`.
7. Resultado agregado se usa para UI y simulaciones mayores.

**Ejemplos de uso (consola / scripts)**
- Entrenar y predecir un partido simple:

```javascript
const fm = new FootballMarkov(['Argentina','Brasil']);
fm.addMatchData('Argentina','Brasil','V');
fm.addMatchData('Brasil','Argentina','D');
fm.trainAllModels();
const p = fm.predictMatch('Argentina','Brasil', 2000);
console.log(p); // { homeWin: ..., draw: ..., awayWin: ... }
```

- Extraer la matriz de un equipo:
```javascript
const matrix = fm.getTeamMatrix('Argentina');
console.table(matrix);
```

- Exportar/importar modelo Markov:
```javascript
const modelData = fm.teamModels['Argentina'].markov.exportModel();
// Guardar `modelData` en backend o localStorage
// Más tarde:
fm.teamModels['Argentina'].markov.importModel(modelData);
```

**Buenas prácticas y recomendaciones**
- Normalizar los códigos de resultado a `'V','E','D'` antes de pasarlos a `addMatchData()`.
- Mantener el historial razonablemente acotado (el código limita a ~20 entradas) para evitar ruido y mejorar rendimiento.
- Usar `exportModel()` para persistir modelos entrenados y así evitar re-entrenamientos costosos en el cliente.
- Para reproducibilidad, controlar la semilla de aleatoriedad (actualmente el código usa `Math.random()` puro).
- Añadir tests unitarios sobre `MarkovChain.train()`, `predictNextState()` y sobre `FootballMarkov.predictMatch()`.

**Depuración**
- Console logs: hay múltiples `console.log` y `console.warn` que ya ofrecen pistas. Buscar en consola las salidas: `Modelo Markov entrenado`, `Matriz obtenida` y `Predicción:`.
- Si `getTeamMatrix()` devuelve warnings de falta de datos, verificar `teamModels[team].historicalData.length`.
- Para validar probabilidades, usar `getTransitionMatrix()` y comprobar que cada fila suma ~1.

**Próximos pasos sugeridos (opcionales)**
- Añadir pruebas unitarias con Jest (o equivalente) para `MarkovChain`.
- Persistencia: añadir guardado/recuperación de `teamModels[].markov` a `localStorage` o backend.
- Visualización: tabla interactiva para explorar matrices y secuencias simuladas.
- Control de semillas para reproducir simulaciones.

---
Fecha: 21-11-2025
Generado por: Documentación automática del código del proyecto
