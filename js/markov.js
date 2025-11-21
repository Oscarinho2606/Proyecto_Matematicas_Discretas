// Clase MarkovChain Ultra Rápida y Confiable
class MarkovChain {
    constructor(states) {
        this.states = states;
        this.transitionMatrix = this.initializeMatrix();
        this.trained = false;
    }
    
    initializeMatrix() {
        const matrix = {};
        // Inicialización optimizada
        this.states.forEach(from => {
            matrix[from] = {};
            this.states.forEach(to => {
                matrix[from][to] = 0;
            });
        });
        return matrix;
    }
    
    train(sequence) {
        if (!sequence || sequence.length < 2) {
            console.warn('⚠️ Secuencia insuficiente para entrenar modelo Markov');
            return;
        }
        
        // Reinicio rápido
        this.transitionMatrix = this.initializeMatrix();
        
        // Conteo optimizado de transiciones
        let transitionCount = 0;
        for (let i = 0; i < sequence.length - 1; i++) {
            const current = sequence[i];
            const next = sequence[i + 1];
            
            if (this.states.includes(current) && this.states.includes(next)) {
                this.transitionMatrix[current][next]++;
                transitionCount++;
            }
        }
        
        if (transitionCount === 0) {
            console.warn('⚠️ No se encontraron transiciones válidas en la secuencia');
            return;
        }
        
        this.normalizeMatrixFast();
        this.trained = true;
        
        console.log(`✅ Modelo Markov entrenado con ${transitionCount} transiciones`);
    }
    
    normalizeMatrixFast() {
        this.states.forEach(from => {
            const total = this.states.reduce((sum, to) => sum + this.transitionMatrix[from][to], 0);
            
            if (total > 0) {
                this.states.forEach(to => {
                    this.transitionMatrix[from][to] /= total;
                });
            } else {
                // Distribución uniforme rápida
                const uniformProb = 1 / this.states.length;
                this.states.forEach(to => {
                    this.transitionMatrix[from][to] = uniformProb;
                });
            }
        });
    }
    
    predictNextState(currentState) {
        if (!this.trained) {
            console.warn('⚠️ Modelo Markov no entrenado, retornando estado aleatorio');
            return this.states[Math.floor(Math.random() * this.states.length)];
        }
        
        const probabilities = this.transitionMatrix[currentState];
        if (!probabilities) {
            console.warn(`⚠️ Estado desconocido: ${currentState}, retornando estado aleatorio`);
            return this.states[Math.floor(Math.random() * this.states.length)];
        }
        
        const random = Math.random();
        let cumulative = 0;
        
        for (const state of this.states) {
            cumulative += probabilities[state];
            if (random <= cumulative) {
                return state;
            }
        }
        
        // Fallback: último estado
        return this.states[this.states.length - 1];
    }
    
    // Simular secuencia de estados
    simulateSequence(startState, length) {
        if (!this.trained) {
            console.warn('⚠️ Modelo no entrenado, no se puede simular secuencia');
            return Array(length).fill(startState);
        }
        
        const sequence = [startState];
        let current = startState;
        
        for (let i = 1; i < length; i++) {
            current = this.predictNextState(current);
            sequence.push(current);
        }
        
        return sequence;
    }
    
    getTransitionMatrix() {
        if (!this.trained) {
            console.warn('⚠️ Modelo no entrenado, retornando matriz por defecto');
            return this.getDefaultMatrix();
        }
        
        return this.transitionMatrix;
    }
    
    getDefaultMatrix() {
        const matrix = {};
        this.states.forEach(from => {
            matrix[from] = {};
            this.states.forEach(to => {
                matrix[from][to] = 1 / this.states.length;
            });
        });
        return matrix;
    }
    
    // Verificar calidad del modelo
    getModelQuality() {
        if (!this.trained) {
            return { trained: false, quality: 0 };
        }
        
        let totalUncertainty = 0;
        let stateCount = 0;
        
        this.states.forEach(from => {
            const probabilities = Object.values(this.transitionMatrix[from]);
            const maxProb = Math.max(...probabilities);
            const uncertainty = 1 - maxProb; // Más bajo es mejor
            totalUncertainty += uncertainty;
            stateCount++;
        });
        
        const avgUncertainty = totalUncertainty / stateCount;
        const quality = Math.max(0, 1 - avgUncertainty);
        
        return {
            trained: true,
            quality: quality,
            uncertainty: avgUncertainty,
            interpretation: quality > 0.7 ? 'Excelente' : 
                           quality > 0.5 ? 'Buena' : 
                           quality > 0.3 ? 'Regular' : 'Pobre'
        };
    }
    
    // Exportar datos del modelo
    exportModel() {
        return {
            states: this.states,
            transitionMatrix: this.transitionMatrix,
            trained: this.trained,
            quality: this.getModelQuality()
        };
    }
    
    // Importar modelo pre-entrenado
    importModel(modelData) {
        if (modelData.states && modelData.transitionMatrix) {
            this.states = modelData.states;
            this.transitionMatrix = modelData.transitionMatrix;
            this.trained = modelData.trained || true;
            console.log('✅ Modelo Markov importado correctamente');
        } else {
            console.error('❌ Datos de modelo inválidos');
        }
    }
}

// Exportar para uso en navegador
if (typeof window !== 'undefined') {
    window.MarkovChain = MarkovChain;
}