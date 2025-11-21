// Aplicación principal - Versión Ultra Rápida (CORREGIDA)
class PredictiveCupApp {
    constructor() {
        this.footballMarkov = null;
        this.teams = [
            // Equipos clasificados
            'Argentina', 'Brasil', 'Francia', 'Inglaterra', 'España', 'Alemania',
            'Portugal', 'Bélgica', 'Países Bajos', 'Italia', 'Croacia', 'Uruguay',
            'Colombia', 'México', 'Estados Unidos', 'Japón', 'Senegal', 'Marruecos'
        ];
        
        this.chart = null;
        this.isCalculating = false;
        this.init();
    }
    
    async init() {
        await this.loadOptimizedData();
        this.initializeUI();
        this.trainModel();
        this.updateProbabilitiesTable();
        this.updateMatrixSelector();
        
        console.log('🚀 Aplicación cargada - Matriz de Transición Funcionando');
    }
    
    // Carga optimizada de datos
    async loadOptimizedData() {
        // Datos pre-procesados para máxima velocidad
        const optimizedMatches = [
            // Partidos clave 2024 (minimalista para velocidad)
            { local: "Argentina", visitante: "Brasil", resultado: "V" },
            { local: "Francia", visitante: "Alemania", resultado: "E" },
            { local: "España", visitante: "Italia", resultado: "V" },
            { local: "Inglaterra", visitante: "Bélgica", resultado: "V" },
            { local: "Portugal", visitante: "Países Bajos", resultado: "E" },
            { local: "México", visitante: "Estados Unidos", resultado: "D" },
            { local: "Japón", visitante: "Corea del Sur", resultado: "V" },
            { local: "Senegal", visitante: "Marruecos", resultado: "E" },
            // Más partidos para tener datos reales
            { local: "Argentina", visitante: "Uruguay", resultado: "V" },
            { local: "Brasil", visitante: "Colombia", resultado: "V" },
            { local: "Francia", visitante: "Italia", resultado: "V" },
            { local: "Alemania", visitante: "Países Bajos", resultado: "E" },
            { local: "España", visitante: "Croacia", resultado: "D" },
            { local: "Portugal", visitante: "Bélgica", resultado: "V" }
        ];
        
        this.footballMarkov = new FootballMarkov(this.teams);
        
        // Procesamiento en lote para mejor performance
        optimizedMatches.forEach(match => {
            this.footballMarkov.addMatchData(match.local, match.visitante, match.resultado);
        });
        
        console.log('📊 Datos cargados:', optimizedMatches.length, 'partidos');
    }
    
    // Inicialización ultra rápida de UI
    initializeUI() {
        this.populateTeamSelects();
        this.setupEventListeners();
        this.initializeChart();
    }
    
    populateTeamSelects() {
        const localSelect = document.getElementById('equipo-local');
        const visitanteSelect = document.getElementById('equipo-visitante');
        
        // Limpiar selects primero
        localSelect.innerHTML = '<option value="">Selecciona equipo...</option>';
        visitanteSelect.innerHTML = '<option value="">Selecciona equipo...</option>';
        
        this.teams.forEach(team => {
            localSelect.add(new Option(team, team));
            visitanteSelect.add(new Option(team, team));
        });
    }
    
    setupEventListeners() {
        // Event listeners optimizados
        document.getElementById('simular-btn').addEventListener('click', () => {
            if (!this.isCalculating) this.simulateMatch();
        });
        
        document.getElementById('simular-mundial-btn').addEventListener('click', () => {
            if (!this.isCalculating) this.simulateWorldCup();
        });
        
        // ✅ CORRECCIÓN: Event listener para la matriz de transición
        document.getElementById('team-matrix-select').addEventListener('change', (e) => {
            console.log('🔧 Cambiando matriz a:', e.target.value);
            this.updateMatrixExample(e.target.value);
        });
    }
    
    initializeChart() {
        const ctx = document.getElementById('probChart').getContext('2d');
        this.chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: this.teams,
                datasets: [{
                    label: 'Probabilidad de Ganar Mundial 2026',
                    data: new Array(this.teams.length).fill(0),
                    backgroundColor: 'rgba(255, 71, 87, 0.8)',
                    borderColor: 'rgba(255, 71, 87, 1)',
                    borderWidth: 2,
                    borderRadius: 4,
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    title: {
                        display: true,
                        text: 'Probabilidades del Mundial 2026',
                        color: '#ffd700',
                        font: { size: 14, weight: 'bold' }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            callback: value => value + '%',
                            color: '#daa520'
                        },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    },
                    x: {
                        ticks: {
                            color: '#daa520',
                            maxRotation: 45,
                            minRotation: 45
                        },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    }
                }
            }
        });
    }
    
    // ✅ CORRECCIÓN: Función mejorada para actualizar el selector de matriz
    updateMatrixSelector() {
        const selector = document.getElementById('team-matrix-select');
        console.log('🔧 Actualizando selector de matriz...');
        
        // Limpiar selector
        selector.innerHTML = '';
        
        // Agregar equipos
        this.teams.forEach(team => {
            const option = new Option(team, team);
            selector.add(option);
        });
        
        // Actualizar matriz con el primer equipo
        if (this.teams.length > 0) {
            console.log('🔧 Inicializando matriz con:', this.teams[0]);
            this.updateMatrixExample(this.teams[0]);
        }
    }
    
    trainModel() {
        this.footballMarkov.trainAllModels();
        console.log('🎯 Modelo entrenado correctamente');
    }
    
    // Simulación de partido ultra rápida
    simulateMatch() {
        if (this.isCalculating) return;
        
        const localTeam = document.getElementById('equipo-local').value;
        const awayTeam = document.getElementById('equipo-visitante').value;
        
        if (!localTeam || !awayTeam) {
            this.showQuickNotification('⚠️ Selecciona ambos equipos', 'warning');
            return;
        }
        
        if (localTeam === awayTeam) {
            this.showQuickNotification('❌ Los equipos deben ser diferentes', 'error');
            return;
        }
        
        this.isCalculating = true;
        this.showQuickLoading();
        
        // Timeout mínimo para mejor UX (sin bloquear)
        setTimeout(() => {
            try {
                const result = this.footballMarkov.predictMatch(localTeam, awayTeam, 5000);
                this.displayMatchResult(localTeam, awayTeam, result);
            } catch (error) {
                console.error('Error en simulación:', error);
                this.showQuickNotification('❌ Error en cálculo', 'error');
            } finally {
                this.isCalculating = false;
                this.hideQuickLoading();
            }
        }, 300);
    }
    
    // Mostrar resultados instantáneos
    displayMatchResult(localTeam, awayTeam, result) {
        const resultCard = document.getElementById('resultado-partido');
        resultCard.classList.remove('hidden');
        
        // Animación instantánea
        resultCard.style.opacity = '0';
        setTimeout(() => {
            resultCard.style.transition = 'opacity 0.3s ease';
            resultCard.style.opacity = '1';
        }, 10);
        
        // Actualización inmediata de la UI
        document.getElementById('match-header').innerHTML = `
            <h4>${localTeam} 🆚 ${awayTeam}</h4>
            <p>Predicción basada en 5,000 simulaciones</p>
        `;
        
        document.getElementById('local-label').textContent = localTeam;
        document.getElementById('away-label').textContent = awayTeam;
        
        // Valores numéricos
        document.getElementById('value-local').textContent = (result.homeWin * 100).toFixed(1) + '%';
        document.getElementById('value-empate').textContent = (result.draw * 100).toFixed(1) + '%';
        document.getElementById('value-visitante').textContent = (result.awayWin * 100).toFixed(1) + '%';
        
        // Animación de barras (optimizada)
        this.animateBarsInstant(result);
        
        // Feedback inmediato
        this.showQuickNotification('✅ Predicción calculada', 'success');
    }
    
    // Animación instantánea de barras
    animateBarsInstant(result) {
        const bars = {
            'red': result.homeWin * 100,
            'gold': result.draw * 100,
            'blue': result.awayWin * 100
        };
        
        Object.keys(bars).forEach(color => {
            const bar = document.querySelector(`.${color}-fill`);
            if (bar) {
                bar.style.transition = 'width 0.5s ease-out';
                bar.style.width = bars[color] + '%';
            }
        });
    }
    
    // Simulación de mundial optimizada
    simulateWorldCup() {
        if (this.isCalculating) return;
        
        this.isCalculating = true;
        this.showQuickLoading();
        
        setTimeout(() => {
            try {
                const groups = this.createOptimizedGroups();
                const results = this.footballMarkov.simulateTournament(groups, 2500);
                
                this.updateProbabilitiesTable(results);
                this.updateChart(results);
                this.showQuickNotification('🌍 Simulación mundial completada', 'success');
            } catch (error) {
                console.error('Error en simulación mundial:', error);
                this.showQuickNotification('❌ Error en simulación', 'error');
            } finally {
                this.isCalculating = false;
                this.hideQuickLoading();
            }
        }, 500);
    }
    
    createOptimizedGroups() {
        return {
            grupoA: ['Argentina', 'México', 'Países Bajos', 'Japón'],
            grupoB: ['Francia', 'Estados Unidos', 'Senegal', 'Croacia'],
            grupoC: ['Brasil', 'España', 'Bélgica', 'Colombia'],
            grupoD: ['Inglaterra', 'Alemania', 'Portugal', 'Uruguay']
        };
    }
    
    updateProbabilitiesTable(results = null) {
        const tbody = document.getElementById('tabla-probabilidades');
        tbody.innerHTML = '';
        
        const sortedTeams = [...this.teams].sort((a, b) => {
            const probA = results ? results[a]?.championProb || 0 : this.footballMarkov.getPerformanceScore(a);
            const probB = results ? results[b]?.championProb || 0 : this.footballMarkov.getPerformanceScore(b);
            return probB - probA;
        });
        
        sortedTeams.forEach(team => {
            const row = document.createElement('tr');
            
            const championProb = results ? results[team]?.championProb || 0 : this.footballMarkov.getPerformanceScore(team) * 0.3;
            const semifinalProb = results ? results[team]?.semifinalProb || 0 : this.footballMarkov.getPerformanceScore(team) * 0.6;
            const currentState = this.footballMarkov.getCurrentState(team);
            const performance = this.footballMarkov.getPerformanceScore(team);
            const momentum = this.calculateMomentum(team);
            const momentumClass = this.getMomentumClass(momentum);
            
            row.innerHTML = `
                <td><strong>${team}</strong></td>
                <td class="red-text">${(championProb * 100).toFixed(1)}%</td>
                <td>${(semifinalProb * 100).toFixed(1)}%</td>
                <td>
                    <span class="match-state ${currentState}"></span>
                    ${this.getStateName(currentState)}
                </td>
                <td class="${momentumClass}">${momentum}</td>
                <td>
                    <div class="performance-bar">
                        <div class="performance-fill" style="width: ${performance * 100}%"></div>
                    </div>
                    <small>${(performance * 100).toFixed(0)}%</small>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    }
    
    calculateMomentum(team) {
        const lastMatches = this.footballMarkov.getLastMatches(team, 5);
        if (lastMatches.length === 0) return 'Neutral';
        
        const wins = lastMatches.filter(m => m.result === 'V').length;
        if (wins >= 4) return '🔥 Excelente';
        if (wins >= 3) return '↑↑↑ Alto';
        if (wins >= 2) return '↑↑ Positivo';
        if (wins >= 1) return '→ Estable';
        return '↓ Bajo';
    }
    
    getMomentumClass(momentum) {
        const classes = {
            '🔥 Excelente': 'momentum-excellent',
            '↑↑↑ Alto': 'momentum-high',
            '↑↑ Positivo': 'momentum-positive',
            '→ Estable': 'momentum-stable',
            '↓ Bajo': 'momentum-low'
        };
        return classes[momentum] || '';
    }
    
    updateChart(results) {
        if (!results) return;
        
        const data = this.teams.map(team => 
            results[team] ? results[team].championProb * 100 : 0
        );
        
        this.chart.data.datasets[0].data = data;
        this.chart.update('none'); // Actualización sin animación para mayor velocidad
    }
    
    // ✅ CORRECCIÓN COMPLETA: Función mejorada para actualizar matriz de transición
    updateMatrixExample(team) {
        console.log('🔧 Actualizando matriz para:', team);
        
        if (!team) {
            console.error('❌ No se proporcionó equipo para la matriz');
            return;
        }
        
        const matrix = this.footballMarkov.getTeamMatrix(team);
        console.log('📊 Matriz obtenida:', matrix);
        
        if (matrix) {
            // Actualizar cada celda de la matriz
            const updateCell = (cellId, value) => {
                const cell = document.getElementById(cellId);
                if (cell) {
                    cell.textContent = value.toFixed(3);
                    cell.style.background = 'var(--black-primary)';
                }
            };
            
            // Victoria → [Victoria, Empate, Derrota]
            updateCell('v-v', matrix.V?.V || 0.333);
            updateCell('v-e', matrix.V?.E || 0.333);
            updateCell('v-d', matrix.V?.D || 0.333);
            
            // Empate → [Victoria, Empate, Derrota]
            updateCell('e-v', matrix.E?.V || 0.333);
            updateCell('e-e', matrix.E?.E || 0.333);
            updateCell('e-d', matrix.E?.D || 0.333);
            
            // Derrota → [Victoria, Empate, Derrota]
            updateCell('d-v', matrix.D?.V || 0.333);
            updateCell('d-e', matrix.D?.E || 0.333);
            updateCell('d-d', matrix.D?.D || 0.333);
            
            console.log('✅ Matriz actualizada correctamente para:', team);
        } else {
            console.warn('⚠️ No hay matriz para el equipo:', team);
            // Matriz por defecto si no hay datos
            this.setDefaultMatrix();
        }
    }
    
    // Matriz por defecto cuando no hay datos
    setDefaultMatrix() {
        const defaultValues = {
            'v-v': 0.600, 'v-e': 0.300, 'v-d': 0.100,
            'e-v': 0.400, 'e-e': 0.300, 'e-d': 0.300,
            'd-v': 0.500, 'd-e': 0.200, 'd-d': 0.300
        };
        
        Object.keys(defaultValues).forEach(cellId => {
            const cell = document.getElementById(cellId);
            if (cell) {
                cell.textContent = defaultValues[cellId].toFixed(3);
                cell.style.background = 'var(--black-primary)';
            }
        });
        
        console.log('🔧 Matriz por defecto establecida');
    }
    
    getStateName(state) {
        return state === 'V' ? 'Victorioso' : state === 'E' ? 'Estable' : 'A la baja';
    }
    
    // Sistema de notificaciones ultra rápido
    showQuickNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `quick-notification quick-notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span>${message}</span>
            </div>
        `;
        
        const bgColor = type === 'error' ? '#ff4757' : 
                       type === 'success' ? '#2ed573' : 
                       type === 'warning' ? '#ffa502' : '#3742fa';
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--black-secondary);
            border: 2px solid ${bgColor};
            border-radius: 8px;
            padding: 0.8rem 1.2rem;
            color: white;
            z-index: 1000;
            max-width: 300px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            transform: translateX(400px);
            transition: transform 0.3s ease;
            font-weight: 600;
        `;
        
        document.body.appendChild(notification);
        
        // Animación de entrada
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 10);
        
        // Auto-remover después de 3 segundos
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
    
    // Loading ultra rápido
    showQuickLoading() {
        // Remover loading existente si hay
        this.hideQuickLoading();
        
        const loading = document.createElement('div');
        loading.className = 'quick-loading';
        loading.id = 'quick-loading';
        loading.innerHTML = `
            <div style="text-align: center;">
                <div class="quick-spinner"></div>
                <div class="loading-text">Calculando...</div>
                <div class="loading-subtext">Resultados en segundos</div>
            </div>
        `;
        document.body.appendChild(loading);
        
        // Animación de entrada
        setTimeout(() => {
            loading.style.opacity = '1';
        }, 10);
    }
    
    hideQuickLoading() {
        const loading = document.getElementById('quick-loading');
        if (loading) {
            loading.style.opacity = '0';
            setTimeout(() => {
                if (loading.parentNode) {
                    loading.parentNode.removeChild(loading);
                }
            }, 300);
        }
    }
}

// Inicialización inmediata cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 DOM Cargado - Iniciando PredictiveCupApp');
    new PredictiveCupApp();
});

// Manejo de errores global
window.addEventListener('error', (event) => {
    console.error('❌ Error global:', event.error);
});