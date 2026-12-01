// Segunda ampliación - modo Momentos históricos.
// Formato: 'Nombre|País|CARACTERÍSTICA|Equipo|frase|partido|búsqueda'
(function (root) {
const D = {
  POR: {
    legend: ['Bodo Illgner|Alemania|REFLEJOS|Real Madrid', 'Rüştü Reçber|Turquía|REFLEJOS|Fenerbahçe'],
    hero: ['Diego Alves|Brasil|PARADA|Valencia|Uno de los mayores paradores de penaltis de la historia de LaLiga.'],
  },
  LD: {
    legend: ['Zé Maria|Brasil|DEFENSA|Corinthians|||Zé Maria Brazilian footballer', 'Jorge Olguín|Argentina|DEFENSA|Argentina', 'Darijo Srna|Croacia|PASE|Shakhtar Donetsk'],
  },
  DFD: {
    legend: ['Miguel Tendillo|España|DEFENSA|Valencia', 'José Ramón Alexanko|España|DEFENSA|Barcelona'],
  },
  DFI: {
    legend: [
      'Wilson Piazza|Brasil|DEFENSA|Cruzeiro', 'Brito|Brasil|FÍSICO|Brasil|||Hércules Brito Ruas', 'Mauro Ramos|Brasil|DEFENSA|Santos|Capitán de Brasil campeona del mundo en 1962.',
      'José Nasazzi|Uruguay|DEFENSA|Uruguay|El Gran Mariscal, capitán campeón del primer Mundial (1930).', 'Willi Schulz|Alemania|DEFENSA|Hamburgo',
      'Hans-Georg Schwarzenbeck|Alemania|DEFENSA|Bayern de Múnich', 'Barry Hulshoff|Países Bajos|DEFENSA|Ajax', 'Velibor Vasović|Yugoslavia|DEFENSA|Ajax',
      'Morten Olsen|Dinamarca|DEFENSA|Anderlecht', 'Siniša Mihajlović|Serbia|TIRO|Lazio|Uno de los mejores lanzadores de faltas de la historia.',
    ],
  },
  LI: {
    legend: [
      'Manuel Amoros|Francia|DEFENSA|Olympique de Marsella', 'Gianluca Pessotto|Italia|DEFENSA|Juventus', 'Alberto Tarantini|Argentina|DEFENSA|Boca Juniors',
      'Everaldo|Brasil|DEFENSA|Grêmio|||Everaldo Marques da Silva', 'Francisco Marinho|Brasil|RITMO|Botafogo', 'Agustín Aranzábal|España|DEFENSA|Real Sociedad',
    ],
    troll: ['Benoît Assou-Ekotto|Camerún|RITMO|Tottenham Hotspur|Reconoció sin rodeos que jugaba al fútbol por el dinero.'],
  },
  MCD: {
    legend: [
      'Ricardo Gallego|España|DEFENSA|Real Madrid', 'Víctor Muñoz|España|FÍSICO|Barcelona', 'Nobby Stiles|Inglaterra|DEFENSA|Manchester United',
      'Herbert Wimmer|Alemania|DEFENSA|Borussia Mönchengladbach', 'Jens Jeremies|Alemania|DEFENSA|Bayern de Múnich', 'Gheorghe Popescu|Rumanía|DEFENSA|Barcelona',
    ],
    hero: ['Costinha|Portugal|DEFENSA|Oporto|Su gol en Old Trafford lanzó al Oporto hacia la Champions 2004.||Costinha Portuguese footballer'],
  },
  MC: {
    legend: [
      'Josep Samitier|España|PASE|Barcelona', 'Luis Milla|España|PASE|Real Madrid|||Luis Milla footballer', 'Paulo Sousa|Portugal|PASE|Juventus',
      'Seydou Keita|Malí|FÍSICO|Barcelona', 'Emre Belözoğlu|Turquía|PASE|Fenerbahçe',
    ],
    hero: [
      'John Jensen|Dinamarca|TIRO|Dinamarca|Abrió el marcador en la final de la Euro 92.',
      'Kim Vilfort|Dinamarca|FÍSICO|Brøndby|Sentenció la final de la Euro 92.',
    ],
    moment: [
      'Maniche|Portugal|TIRO|Oporto|Zapatazo con efecto para llevar a Portugal a la final.|Semifinal de la Euro 2004 vs Países Bajos|Maniche footballer',
      'Freddy Rincón|Colombia|FÍSICO|Colombia|Gol en el minuto 92 tras una pared con Valderrama.|Mundial 1990 vs Alemania',
    ],
  },
  MCO: {
    legend: [
      'José Luis Caminero|España|FÍSICO|Atlético de Madrid', 'Zinho|Brasil|PASE|Palmeiras', 'Raí|Brasil|PASE|São Paulo|||Raí Souza Vieira de Oliveira',
      'Enzo Scifo|Bélgica|PASE|Anderlecht', 'Mohamed Aboutrika|Egipto|PASE|Al-Ahly', 'Keisuke Honda|Japón|TIRO|CSKA de Moscú', 'Álvaro Recoba|Uruguay|TIRO|Inter de Milán',
      'Krasimir Balakov|Bulgaria|PASE|Stuttgart', 'Jari Litmanen|Finlandia|PASE|Ajax', 'Zlatko Zahovič|Eslovenia|PASE|Oporto',
    ],
    hero: ['Milinko Pantić|Serbia|TIRO|Atlético de Madrid|Héroe del doblete del Atlético en 1996.'],
  },
  EI: {
    legend: [
      'Edu|Brasil|REGATE|Santos|||Edu Jonas Eduardo Américo', 'Paulo César Caju|Brasil|REGATE|Botafogo', 'Éder Aleixo|Brasil|TIRO|Atlético Mineiro',
      'Lee Sharpe|Inglaterra|REGATE|Manchester United', 'Stephan El Shaarawy|Italia|RITMO|Milan', 'Kaoru Mitoma|Japón|REGATE|Brighton & Hove Albion',
      'Gabriel Martinelli|Brasil|RITMO|Arsenal', 'Lobo Carrasco|España|REGATE|Barcelona|||Francisco José Carrasco', 'Txetxu Rojo|España|REGATE|Athletic Club',
    ],
  },
  ED: {
    legend: [
      'Andrei Kanchelskis|Rusia|RITMO|Manchester United', 'Franco Causio|Italia|REGATE|Juventus', 'Jürgen Grabowski|Alemania|REGATE|Eintracht Fráncfort',
      'Dominique Rocheteau|Francia|REGATE|Saint-Étienne', 'René Houseman|Argentina|REGATE|Huracán', 'Nolberto Solano|Perú|PASE|Newcastle United',
      'Hasan Salihamidžić|Bosnia y Herzegovina|FÍSICO|Bayern de Múnich',
    ],
  },
  DC: {
    legend: [
      'Jorge Valdano|Argentina|TIRO|Real Madrid', 'Ramón Díaz|Argentina|TIRO|River Plate', 'Claudio López|Argentina|RITMO|Valencia', 'Abel Balbo|Argentina|TIRO|Roma',
      'Edmundo|Brasil|REGATE|Vasco da Gama|||Edmundo Alves de Souza Neto', 'Luís Fabiano|Brasil|TIRO|Sevilla', 'Frédéric Kanouté|Malí|TIRO|Sevilla',
      'Jan Ceulemans|Bélgica|FÍSICO|Club Brujas', 'Mario Gómez|Alemania|TIRO|Bayern de Múnich', 'Lukas Podolski|Alemania|TIRO|Colonia',
      'Klaas-Jan Huntelaar|Países Bajos|TIRO|Ajax', 'Pierre-Emerick Aubameyang|Gabón|RITMO|Borussia Dortmund', 'Kalusha Bwalya|Zambia|TIRO|PSV Eindhoven',
      'Hossam Hassan|Egipto|TIRO|Al-Ahly', 'Ali Daei|Irán|TIRO|Irán', 'Cha Bum-kun|Corea del Sur|TIRO|Eintracht Fráncfort',
      'Kazuyoshi Miura|Japón|TIRO|Yokohama FC|El futbolista profesional más veterano del mundo.', 'Clint Dempsey|Estados Unidos|TIRO|Fulham',
      'Carlos Vela|México|TIRO|Real Sociedad', 'Faustino Asprilla|Colombia|RITMO|Parma', 'Rubén Sosa|Uruguay|TIRO|Inter de Milán',
      'Claudio Pizarro|Perú|TIRO|Werder Bremen', 'Paolo Guerrero|Perú|TIRO|Perú', 'Salvador Cabañas|Paraguay|TIRO|América',
      'Roque Santa Cruz|Paraguay|TIRO|Bayern de Múnich', 'Óscar Cardozo|Paraguay|TIRO|Benfica', 'Ivica Olić|Croacia|TIRO|Bayern de Múnich',
      'Jon Dahl Tomasson|Dinamarca|TIRO|Milan', 'Preben Elkjær|Dinamarca|TIRO|Hellas Verona', 'Savo Milošević|Serbia|TIRO|Real Zaragoza',
    ],
    moment: [
      'Roy Makaay|Países Bajos|TIRO|Bayern de Múnich|Gol a los 10 segundos, el más rápido de la historia de la Champions.|Champions 2007 vs Real Madrid',
      'Rabah Madjer|Argelia|TIRO|Oporto|El gol de tacón más famoso de la historia.|Final de la Copa de Europa 1987 vs Bayern',
      'Tim Cahill|Australia|FÍSICO|Everton|Volea imposible de primeras.|Mundial 2014 vs Países Bajos',
      'Landon Donovan|Estados Unidos|RITMO|LA Galaxy|Gol en el 91 para pasar de ronda.|Mundial 2010 vs Argelia',
      'Sebastián Abreu|Uruguay|TIRO|Uruguay|Penalti decisivo a lo Panenka.|Cuartos del Mundial 2010 vs Ghana',
      'Emil Kostadinov|Bulgaria|TIRO|Oporto|Gol en el último minuto en París para ir al Mundial.|Clasificación para el Mundial 1994 vs Francia',
      'Yordan Letchkov|Bulgaria|FÍSICO|Hamburgo|Cabezazo en plancha para eliminar a la campeona.|Cuartos del Mundial 1994 vs Alemania',
    ],
    troll: [
      'Asamoah Gyan|Ghana|TIRO|Ghana|Falló el penalti del último minuto ante Uruguay en 2010.',
      'Mateja Kežman|Serbia|TIRO|Atlético de Madrid',
      'Tomas Brolin|Suecia|TIRO|Leeds United|Brilló en el Mundial 94 y acabó irreconocible en el Leeds.',
    ],
  },
};
if (typeof module !== 'undefined' && module.exports) module.exports = D;
else (root.SF_MOM_DATA = root.SF_MOM_DATA || []).push(D);
})(typeof window !== 'undefined' ? window : globalThis);
