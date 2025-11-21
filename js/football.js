// Clase especializada para fútbol - Versión Ultra Rápida y Corregida
class FootballMarkov {
    constructor(teams) {
        this.teams = teams;
        this.teamModels = {};
        this.states = ['V', 'E', 'D'];
        
        // Cache para resultados frecuentes
        this.predictionCache = new Map();
        this.performanceCache = new Map();
        
        // Inicialización optimizada
        this.initializeTeams(teams);
    }
    
    // Inicialización rápida de equipos
    initializeTeams(teams) {
        const rankings = this.getInitialRankings();
        
        teams.forEach(team => {
            this.teamModels[team] = {
                markov: new MarkovChain(this.states),
                historicalData: [],
                lastMatches: [],
                performanceScore: 0.5,
                worldRanking: rankings[team] || 50
            };
        });
    }
    
    // Rankings optimizados
    getInitialRankings() {
        return {
            'Argentina': 1, 'Francia': 2, 'Brasil': 3, 'Inglaterra': 4, 'Bélgica': 5,
            'Portugal': 6, 'España': 7, 'Países Bajos': 8, 'Italia': 9, 'Croacia': 10,
            'Alemania': 11, 'Uruguay': 12, 'Colombia': 13, 'México': 14, 'Estados Unidos': 15,
            'Japón': 16, 'Senegal': 17, 'Irán': 18, 'Corea del Sur': 19, 'Marruecos': 20,
            'Suiza': 21, 'Serbia': 22, 'Australia': 23, 'Austria': 24, 'Suecia': 25,
            'Polonia': 26, 'Egipto': 27, 'Ecuador': 28, 'Chile': 29, 'Nigeria': 30
        };
    }
    
    // Agregar datos de partido (optimizado)
    addMatchData(homeTeam, awayTeam, result) {
        const homeResult = result;
        const awayResult = this.invertResult(result);
        
        // Actualización en lote para mejor performance
        this.updateTeamData(homeTeam, awayTeam, homeResult, true);
        this.updateTeamData(awayTeam, homeTeam, awayResult, false);
        
        // Limpiar cache
        this.predictionCache.clear();
        
        console.log(`⚽ Partido agregado: ${homeTeam} ${result} ${awayTeam}`);
    }
    
    // Actualización optimizada de datos de equipo
    updateTeamData(team, opponent, result, isHome) {
        if (!this.teamModels[team]) {
            console.warn(`⚠️ Equipo no encontrado: ${team}`);
            return;
        }
        
        const model = this.teamModels[team];
        model.historicalData.push(result);
        
        // Limitar historial para mejor performance
        if (model.historicalData.length > 20) {
            model.historicalData = model.historicalData.slice(-20);
        }
        
        model.lastMatches.push({
            opponent,
            result,
            isHome,
            date: Date.now()
        });
        
        // Limitar últimos partidos
        if (model.lastMatches.length > 10) {
            model.lastMatches = model.lastMatches.slice(-10);
        }
        
        this.updatePerformanceScore(team, result);
    }
    
    // Actualización de performance optimizada
    updatePerformanceScore(team, result) {
        const weight = 0.1;
        const resultValue = result === 'V' ? 1 : result === 'E' ? 0.5 : 0;
        const model = this.teamModels[team];
        
        if (!model) return;
        
        model.performanceScore = 
            (1 - weight) * model.performanceScore + weight * resultValue;
            
        this.performanceCache.delete(team);
    }
    
    // Invertir resultado (función pura para mejor performance)
    invertResult(result) {
        return result === 'V' ? 'D' : result === 'D' ? 'V' : 'E';
    }
    
    // Entrenamiento optimizado
    trainAllModels() {
        let trainedCount = 0;
        
        this.teams.forEach(team => {
            const model = this.teamModels[team];
            if (model.historicalData.length > 1) {
                model.markov.train(model.historicalData);
                trainedCount++;
            }
        });
        
        console.log(`🎯 Modelos entrenados: ${trainedCount}/${this.teams.length}`);

        // Validar que las matrices entrenadas corresponden a los conteos reales
        try {
            const validation = this.validateAllTeams();
            const problems = validation.filter(r => !r.ok);
            if (problems.length > 0) {
                console.warn(`⚠️ Se detectaron discrepancias en ${problems.length} modelos:`);
                problems.forEach(p => {
                    console.warn(` - ${p.team}: ${p.reason}`);
                });
            } else {
                console.log('✅ Todas las matrices de transición validadas correctamente');
            }
        } catch (e) {
            console.error('❌ Error al validar modelos:', e);
        }
    }
    
    // Predicción ultra rápida con cache
    predictMatch(homeTeam, awayTeam, simulations = 5000) {
        const cacheKey = `${homeTeam}-${awayTeam}-${simulations}`;
        
        // Verificar cache primero
        if (this.predictionCache.has(cacheKey)) {
            return this.predictionCache.get(cacheKey);
        }
        
        if (!this.teamModels[homeTeam] || !this.teamModels[awayTeam]) {
            console.warn(`⚠️ Equipos no encontrados: ${homeTeam} vs ${awayTeam}`);
            const defaultResult = { homeWin: 0.33, draw: 0.34, awayWin: 0.33 };
            this.predictionCache.set(cacheKey, defaultResult);
            return defaultResult;
        }
        
        let homeWins = 0, draws = 0, awayWins = 0;
        
        // Optimización: pre-calcular valores frecuentes
        const homeModel = this.teamModels[homeTeam];
        const awayModel = this.teamModels[awayTeam];
        const homePerformance = homeModel.performanceScore;
        const awayPerformance = awayModel.performanceScore;
        const homeRanking = homeModel.worldRanking;
        const awayRanking = awayModel.worldRanking;
        
        for (let i = 0; i < simulations; i++) {
            const homeNext = this.predictTeamNextResultOptimized(homeTeam);
            const awayNext = this.predictTeamNextResultOptimized(awayTeam);
            
            const finalResult = this.combinePredictionsOptimized(
                homeNext, awayNext, homePerformance, awayPerformance, 
                homeRanking, awayRanking, true
            );
            
            if (finalResult === 'V') homeWins++;
            else if (finalResult === 'E') draws++;
            else awayWins++;
        }
        
        const result = {
            homeWin: homeWins / simulations,
            draw: draws / simulations,
            awayWin: awayWins / simulations
        };
        
        // Guardar en cache
        this.predictionCache.set(cacheKey, result);
        
        console.log(`📊 Predicción: ${homeTeam} ${(result.homeWin * 100).toFixed(1)}% - Empate ${(result.draw * 100).toFixed(1)}% - ${awayTeam} ${(result.awayWin * 100).toFixed(1)}%`);
        
        return result;
    }
    
    // Predicción optimizada de equipo
    predictTeamNextResultOptimized(team) {
        const model = this.teamModels[team];
        if (!model || model.historicalData.length === 0) {
            return this.states[Math.floor(Math.random() * 3)];
        }
        
        const lastState = model.historicalData[model.historicalData.length - 1];
        return model.markov.predictNextState(lastState);
    }
    
    // Combinación de predicciones optimizada
    combinePredictionsOptimized(homePred, awayPred, homePerf, awayPerf, homeRank, awayRank, isHomeGame) {
        const homeAdvantage = isHomeGame ? 0.15 : 0;
        const rankingFactor = (awayRank - homeRank) / 100;
        
        // Probabilidades base pre-calculadas
        let probs = {
            'V': 0.3 + (homePerf - 0.5) * 0.4 + rankingFactor,
            'E': 0.4 - Math.abs(homePerf - awayPerf) * 0.2 - Math.abs(rankingFactor) * 0.5,
            'D': 0.3 + (awayPerf - 0.5) * 0.4 - rankingFactor
        };
        
        // Ajustes por predicciones
        if (homePred === 'V') probs['V'] += 0.15;
        if (homePred === 'D') probs['D'] += 0.15;
        if (awayPred === 'V') probs['D'] += 0.15;
        if (awayPred === 'D') probs['V'] += 0.15;
        
        // Ventaja local
        if (isHomeGame) {
            probs['V'] += homeAdvantage;
            probs['D'] -= homeAdvantage / 2;
            probs['E'] -= homeAdvantage / 2;
        }
        
        // Normalización rápida
        probs['V'] = Math.max(0.05, probs['V']);
        probs['E'] = Math.max(0.05, probs['E']);
        probs['D'] = Math.max(0.05, probs['D']);
        
        const total = probs['V'] + probs['E'] + probs['D'];
        probs['V'] /= total;
        probs['E'] /= total;
        probs['D'] /= total;
        
        // Selección optimizada
        const random = Math.random();
        return random < probs['V'] ? 'V' : random < probs['V'] + probs['E'] ? 'E' : 'D';
    }
    
    // Simulación de torneo optimizada
    simulateTournament(groups, simulations = 2500) {
        console.log(`🌍 Iniciando simulación de torneo: ${simulations} iteraciones`);
        
        const teamStats = {};
        
        // Inicialización rápida
        this.teams.forEach(team => {
            teamStats[team] = { 
                championships: 0, 
                semifinals: 0, 
                quarterfinals: 0, 
                groupStage: 0 
            };
        });
        
        // Simulación optimizada
        for (let sim = 0; sim < simulations; sim++) {
            const winners = this.simulateSingleTournamentFast();
            
            if (winners.champion) teamStats[winners.champion].championships++;
            winners.semifinalists.forEach(team => teamStats[team].semifinals++);
            winners.quarterfinalists.forEach(team => teamStats[team].quarterfinals++);
            winners.groupStage.forEach(team => teamStats[team].groupStage++);
        }
        
        // Conversión a probabilidades
        Object.keys(teamStats).forEach(team => {
            const stats = teamStats[team];
            stats.championProb = stats.championships / simulations;
            stats.semifinalProb = stats.semifinals / simulations;
            stats.quarterfinalProb = stats.quarterfinals / simulations;
            stats.groupStageProb = stats.groupStage / simulations;
        });
        
        console.log(`✅ Simulación de torneo completada`);
        return teamStats;
    }
    
    // Simulación rápida de torneo
    simulateSingleTournamentFast() {
        // Ranking basado en performance (más rápido que ordenar completo)
        const rankedTeams = this.teams
            .map(team => ({
                name: team,
                performance: this.teamModels[team]?.performanceScore || 0.5,
                ranking: this.teamModels[team]?.worldRanking || 50
            }))
            .sort((a, b) => {
                // Combinar performance y ranking para mejor precisión
                const scoreA = (a.performance * 0.7) + ((51 - a.ranking) / 50 * 0.3);
                const scoreB = (b.performance * 0.7) + ((51 - b.ranking) / 50 * 0.3);
                return scoreB - scoreA;
            })
            .map(item => item.name);
        
        // Mezcla rápida con algo de aleatoriedad
        const shuffled = this.fastShuffle(rankedTeams);
        
        return {
            champion: shuffled[0],
            finalist: shuffled[1],
            semifinalists: shuffled.slice(0, 4),
            quarterfinalists: shuffled.slice(0, 8),
            groupStage: shuffled.slice(8)
        };
    }
    
    // Algoritmo de mezcla rápido
    fastShuffle(array) {
        const result = [...array];
        for (let i = result.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [result[i], result[j]] = [result[j], result[i]];
        }
        return result;
    }
    
    // ✅ CORRECCIÓN COMPLETA: Función de matriz de transición
    getTeamMatrix(team) {
        console.log(`🔧 Solicitando matriz para: ${team}`);
        
        if (!this.teamModels[team]) {
            console.warn(`❌ No se encontró modelo para el equipo: ${team}`);
            return null;
        }
        
        const model = this.teamModels[team];
        
        // Verificar si el modelo tiene datos históricos
        if (!model.historicalData || model.historicalData.length < 2) {
            console.warn(`⚠️ Equipo ${team} no tiene suficientes datos históricos (${model.historicalData?.length || 0} partidos)`);
            
            // Retornar matriz por defecto si no hay datos
            return this.getDefaultMatrix();
        }
        
        // Obtener la matriz del modelo Markov
        const matrix = model.markov.getTransitionMatrix();
        
        if (!matrix || !matrix.V || !matrix.E || !matrix.D) {
            console.warn(`⚠️ No se pudo obtener matriz válida para: ${team}`);
            return this.getDefaultMatrix();
        }
        
        console.log(`📊 Matriz obtenida para ${team}:`, {
            'V→V': matrix.V.V,
            'V→E': matrix.V.E, 
            'V→D': matrix.V.D,
            'E→V': matrix.E.V,
            'E→E': matrix.E.E,
            'E→D': matrix.E.D,
            'D→V': matrix.D.V,
            'D→E': matrix.D.E,
            'D→D': matrix.D.D
        });
        
        return matrix;
    }
    
    // Matriz por defecto cuando no hay datos suficientes
    getDefaultMatrix() {
        return {
            V: { V: 0.6, E: 0.3, D: 0.1 },
            E: { V: 0.4, E: 0.3, D: 0.3 },
            D: { V: 0.5, E: 0.2, D: 0.3 }
        };
    }
    
    // Métodos de acceso optimizados
    getLastMatches(team, count = 5) {
        const model = this.teamModels[team];
        return model ? model.lastMatches.slice(-count) : [];
    }
    
    getCurrentState(team) {
        const model = this.teamModels[team];
        return model && model.historicalData.length > 0 
            ? model.historicalData[model.historicalData.length - 1] 
            : 'E';
    }
    
    getPerformanceScore(team) {
        if (this.performanceCache.has(team)) {
            return this.performanceCache.get(team);
        }
        
        const model = this.teamModels[team];
        const score = model ? model.performanceScore : 0.5;
        this.performanceCache.set(team, score);
        return score;
    }
    
    getWorldRanking(team) {
        const model = this.teamModels[team];
        return model ? model.worldRanking : 50;
    }
    
    // Obtener estadísticas del equipo
    getTeamStats(team) {
        const model = this.teamModels[team];
        if (!model) return null;
        
        const historicalData = model.historicalData || [];
        const wins = historicalData.filter(r => r === 'V').length;
        const draws = historicalData.filter(r => r === 'E').length;
        const losses = historicalData.filter(r => r === 'D').length;
        const total = historicalData.length;
        
        return {
            wins,
            draws,
            losses,
            total,
            winRate: total > 0 ? (wins / total) : 0,
            performance: model.performanceScore,
            ranking: model.worldRanking,
            lastMatches: model.lastMatches.slice(-5)
        };
    }
    
    // Verificar estado del modelo
    getModelStatus() {
        const status = {
            totalTeams: this.teams.length,
            teamsWithData: 0,
            teamsTrained: 0,
            totalMatches: 0
        };
        
        this.teams.forEach(team => {
            const model = this.teamModels[team];
            if (model && model.historicalData.length > 0) {
                status.teamsWithData++;
                status.totalMatches += model.historicalData.length;
            }
            if (model && model.historicalData.length > 1) {
                status.teamsTrained++;
            }
        });
        
        return status;
    }

    /**
     * Recalcula las transiciones desde el historial de un equipo y las compara
     * con la matriz entrenada en el MarkovChain del equipo.
     * Retorna un objeto con el resultado de la validación y detalles.
     */
    validateTeamMarkov(team) {
        const EPS = 1e-6;
        const model = this.teamModels[team];
        if (!model) return { team, ok: false, reason: 'Equipo no encontrado' };

        const seq = model.historicalData || [];
        if (seq.length < 2) return { team, ok: false, reason: `Datos insuficientes (${seq.length})` };

        // Inicializar contadores
        const states = this.states;
        const counts = {};
        states.forEach(s => { counts[s] = {}; states.forEach(t => counts[s][t] = 0); });

        // Contar transiciones en el historial (orden cronológico asumido)
        for (let i = 0; i < seq.length - 1; i++) {
            const from = seq[i];
            const to = seq[i + 1];
            if (states.includes(from) && states.includes(to)) counts[from][to]++;
        }

        // Normalizar a probabilidades
        const recomputed = {};
        let rowOk = true;
        const rowSums = {};
        states.forEach(from => {
            const total = states.reduce((s, to) => s + counts[from][to], 0);
            rowSums[from] = total;
            recomputed[from] = {};
            if (total > 0) {
                states.forEach(to => { recomputed[from][to] = counts[from][to] / total; });
            } else {
                // Si no hay transiciones desde este estado, asumimos distribución uniforme
                const uniform = 1 / states.length;
                states.forEach(to => { recomputed[from][to] = uniform; });
            }
        });

        // Obtener matriz entrenada
        const trainedMatrix = model.markov.getTransitionMatrix();

        // Comparar
        const diffs = {};
        states.forEach(from => {
            diffs[from] = {};
            states.forEach(to => {
                const a = Number((trainedMatrix[from] && trainedMatrix[from][to]) || 0);
                const b = Number(recomputed[from][to] || 0);
                const d = Math.abs(a - b);
                diffs[from][to] = d;
                if (d > EPS) rowOk = false;
            });
        });

        // Comprobar sumas de filas en la matriz entrenada
        const trainedRowSums = {};
        states.forEach(from => {
            const sum = states.reduce((s, to) => s + ((trainedMatrix[from] && trainedMatrix[from][to]) || 0), 0);
            trainedRowSums[from] = sum;
            if (Math.abs(sum - 1) > 1e-5) rowOk = false;
        });

        return {
            team,
            ok: rowOk,
            reason: rowOk ? 'OK' : 'Diferencias detectadas entre conteos y matriz entrenada',
            counts,
            recomputed,
            trainedMatrix,
            diffs,
            rowSums,
            trainedRowSums
        };
    }

    /**
     * Valida todos los equipos y retorna un array con los resultados por equipo.
     */
    validateAllTeams() {
        const results = [];
        this.teams.forEach(team => {
            try {
                results.push(this.validateTeamMarkov(team));
            } catch (e) {
                results.push({ team, ok: false, reason: 'Error al validar: ' + String(e) });
            }
        });
        return results;
    }
    
    // Limpiar cache periódicamente
    clearCache() {
        this.predictionCache.clear();
        this.performanceCache.clear();
        console.log('🧹 Cache limpiado');
    }
    
    // Reinicializar modelo específico
    resetTeamModel(team) {
        if (this.teamModels[team]) {
            this.teamModels[team] = {
                markov: new MarkovChain(this.states),
                historicalData: [],
                lastMatches: [],
                performanceScore: 0.5,
                worldRanking: this.getInitialRankings()[team] || 50
            };
            console.log(`🔄 Modelo reinicializado para: ${team}`);
        }
    }
    
    // Agregar múltiples partidos en lote
    addMultipleMatches(matches) {
        console.log(`📥 Agregando ${matches.length} partidos en lote...`);
        
        matches.forEach(match => {
            this.addMatchData(match.local, match.visitante, match.resultado);
        });
        
        // Re-entrenar todos los modelos después de agregar datos
        this.trainAllModels();
        this.clearCache();
        
        console.log(`✅ ${matches.length} partidos agregados y modelos re-entrenados`);
    }
}

// Función de utilidad para generar datos de ejemplo
FootballMarkov.generateSampleData = function(teams, matchCount = 50) {
    const matches = [];
    const results = ['V', 'E', 'D'];
    
    for (let i = 0; i < matchCount; i++) {
        const homeIndex = Math.floor(Math.random() * teams.length);
        let awayIndex;
        do {
            awayIndex = Math.floor(Math.random() * teams.length);
        } while (awayIndex === homeIndex);
        
        const homeTeam = teams[homeIndex];
        const awayTeam = teams[awayIndex];
        const resultado = results[Math.floor(Math.random() * 3)];
        
        matches.push({
            local: homeTeam,
            visitante: awayTeam,
            resultado: resultado
        });
    }
    
    return matches;
};

// Exportar para uso en navegador
if (typeof window !== 'undefined') {
    window.FootballMarkov = FootballMarkov;
}