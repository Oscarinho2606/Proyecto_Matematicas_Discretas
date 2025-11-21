// Clase para manejar datos en tiempo real de Football-Data.org
class RealTimeFootballData {
    constructor() {
        this.apiToken = '4fec6d052ca945798eb354069544cdad';
        this.baseURL = 'https://api.football-data.org/v4';
        this.headers = {
            'X-Auth-Token': this.apiToken,
            'Content-Type': 'application/json'
        };
        this.cache = new Map();
    }

    // Obtener todos los partidos del Mundial 2022
    async getWorldCup2022Matches() {
        const cacheKey = 'worldcup2022_matches';
        
        // Verificar cache primero
        if (this.cache.has(cacheKey)) {
            return this.cache.get(cacheKey);
        }

        try {
            console.log('🌍 Obteniendo datos del Mundial 2022...');
            
            const response = await fetch(`${this.baseURL}/competitions/WC/matches?season=2022`, {
                method: 'GET',
                headers: this.headers
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            if (data && data.matches) {
                console.log(`✅ ${data.matches.length} partidos del Mundial 2022 obtenidos`);
                this.cache.set(cacheKey, data.matches);
                return data.matches;
            } else {
                throw new Error('No se pudieron obtener los partidos del Mundial 2022');
            }

        } catch (error) {
            console.error('❌ Error obteniendo datos del Mundial 2022:', error);
            
            // Retornar datos de respaldo en caso de error
            return this.getBackupWorldCupData();
        }
    }

    // Procesar partidos del Mundial 2022 para el modelo Markov
    processWorldCupMatches(matches) {
        const processedMatches = [];
        
        matches.forEach(match => {
            if (match.status === 'FINISHED' && match.score && match.score.fullTime) {
                const homeTeam = this.normalizeTeamName(match.homeTeam.name);
                const awayTeam = this.normalizeTeamName(match.awayTeam.name);
                const homeScore = match.score.fullTime.home;
                const awayScore = match.score.fullTime.away;
                
                let result;
                if (homeScore > awayScore) {
                    result = 'V'; // Victoria local
                } else if (homeScore < awayScore) {
                    result = 'D'; // Derrota local
                } else {
                    result = 'E'; // Empate
                }
                
                processedMatches.push({
                    local: homeTeam,
                    visitante: awayTeam,
                    resultado: result,
                    fecha: match.utcDate,
                    competencia: 'Mundial 2022',
                    score: `${homeScore}-${awayScore}`
                });
            }
        });
        
        return processedMatches;
    }

    // Normalizar nombres de equipos para coincidir con nuestra lista
    normalizeTeamName(apiName) {
        const nameMap = {
            // Nombres de la API -> Nombres en nuestra lista
            'Argentina': 'Argentina',
            'Brazil': 'Brasil',
            'France': 'Francia',
            'England': 'Inglaterra',
            'Spain': 'España',
            'Germany': 'Alemania',
            'Portugal': 'Portugal',
            'Belgium': 'Bélgica',
            'Netherlands': 'Países Bajos',
            'Croatia': 'Croacia',
            'Italy': 'Italia',
            'Uruguay': 'Uruguay',
            'Colombia': 'Colombia',
            'Mexico': 'México',
            'USA': 'Estados Unidos',
            'Japan': 'Japón',
            'Senegal': 'Senegal',
            'Morocco': 'Marruecos',
            'Switzerland': 'Suiza',
            'Poland': 'Polonia',
            'South Korea': 'Corea del Sur',
            'Australia': 'Australia',
            'Iran': 'Irán',
            'Tunisia': 'Túnez',
            'Serbia': 'Serbia',
            'Denmark': 'Dinamarca',
            'Ecuador': 'Ecuador',
            'Paraguay': 'Paraguay',
            'Ghana': 'Ghana',
            'Cameroon': 'Camerún',
            'Canada': 'Canadá',
            'Qatar': 'Qatar',
            'Saudi Arabia': 'Arabia Saudita',
            'Costa Rica': 'Costa Rica',
            'Wales': 'Gales'
        };
        
        return nameMap[apiName] || apiName;
    }

    // Datos de respaldo del Mundial 2022 (en caso de que falle la API)
    getBackupWorldCupData() {
        console.log('🔄 Usando datos de respaldo del Mundial 2022');
        
        const worldCup2022Matches = [
            // Fase de Grupos
            { local: "Qatar", visitante: "Ecuador", resultado: "D", score: "0-2" },
            { local: "Inglaterra", visitante: "Irán", resultado: "V", score: "6-2" },
            { local: "Senegal", visitante: "Países Bajos", resultado: "D", score: "0-2" },
            { local: "Estados Unidos", visitante: "Gales", resultado: "E", score: "1-1" },
            { local: "Argentina", visitante: "Arabia Saudita", resultado: "D", score: "1-2" },
            { local: "Dinamarca", visitante: "Túnez", resultado: "E", score: "0-0" },
            { local: "México", visitante: "Polonia", resultado: "E", score: "0-0" },
            { local: "Francia", visitante: "Australia", resultado: "V", score: "4-1" },
            { local: "Marruecos", visitante: "Croacia", resultado: "E", score: "0-0" },
            { local: "Alemania", visitante: "Japón", resultado: "D", score: "1-2" },
            { local: "España", visitante: "Costa Rica", resultado: "V", score: "7-0" },
            { local: "Bélgica", visitante: "Canadá", resultado: "V", score: "1-0" },
            { local: "Suiza", visitante: "Camerún", resultado: "V", score: "1-0" },
            { local: "Uruguay", visitante: "Corea del Sur", resultado: "E", score: "0-0" },
            { local: "Portugal", visitante: "Ghana", resultado: "V", score: "3-2" },
            { local: "Brasil", visitante: "Serbia", resultado: "V", score: "2-0" },

            // Partidos clave de fases eliminatorias
            { local: "Países Bajos", visitante: "Estados Unidos", resultado: "V", score: "3-1" },
            { local: "Argentina", visitante: "Australia", resultado: "V", score: "2-1" },
            { local: "Francia", visitante: "Polonia", resultado: "V", score: "3-1" },
            { local: "Inglaterra", visitante: "Senegal", resultado: "V", score: "3-0" },
            { local: "Japón", visitante: "Croacia", resultado: "E", score: "1-1" }, // Croacia ganó en penales
            { local: "Brasil", visitante: "Corea del Sur", resultado: "V", score: "4-1" },
            { local: "Marruecos", visitante: "España", resultado: "E", score: "0-0" }, // Marruecos ganó en penales
            { local: "Portugal", visitante: "Suiza", resultado: "V", score: "6-1" },

            // Cuartos de final
            { local: "Croacia", visitante: "Brasil", resultado: "E", score: "1-1" }, // Croacia ganó en penales
            { local: "Países Bajos", visitante: "Argentina", resultado: "E", score: "2-2" }, // Argentina ganó en penales
            { local: "Marruecos", visitante: "Portugal", resultado: "V", score: "1-0" },
            { local: "Inglaterra", visitante: "Francia", resultado: "D", score: "1-2" },

            // Semifinales
            { local: "Argentina", visitante: "Croacia", resultado: "V", score: "3-0" },
            { local: "Francia", visitante: "Marruecos", resultado: "V", score: "2-0" },

            // Final
            { local: "Argentina", visitante: "Francia", resultado: "E", score: "3-3" } // Argentina ganó en penales
        ];

        return worldCup2022Matches;
    }

    // Obtener estadísticas de equipos específicos
    async getTeamStatistics(teamName) {
        try {
            // Primero necesitamos el ID del equipo
            const teamId = await this.getTeamId(teamName);
            if (!teamId) return null;

            const response = await fetch(`${this.baseURL}/teams/${teamId}`, {
                method: 'GET',
                headers: this.headers
            });

            if (response.ok) {
                const data = await response.json();
                return data;
            }
        } catch (error) {
            console.error(`Error obteniendo estadísticas de ${teamName}:`, error);
        }
        return null;
    }

    // Buscar ID del equipo por nombre
    async getTeamId(teamName) {
        const teamMap = {
            'Argentina': 28,
            'Brasil': 764,
            'Francia': 773,
            'Inglaterra': 770,
            'España': 760,
            'Alemania': 759,
            'Portugal': 765,
            'Bélgica': 805,
            'Países Bajos': 766,
            'Italia': 784,
            'Croacia': 799,
            'Uruguay': 758
        };

        return teamMap[teamName] || null;
    }

    // Limpiar cache
    clearCache() {
        this.cache.clear();
    }
}

// Exportar para uso global
if (typeof window !== 'undefined') {
    window.RealTimeFootballData = RealTimeFootballData;
}