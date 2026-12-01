// Ampliación para todas las posiciones - modo Momentos históricos.
// Formato: 'Nombre|País|CARACTERÍSTICA|Equipo|frase|partido|búsqueda'
(function (root) {
const D = {
  POR: {
    legend: [
      'Ladislao Mazurkiewicz|Uruguay|AGILIDAD|Peñarol', 'Amadeo Carrizo|Argentina|TOQUE DE BALÓN|River Plate', 'Hugo Gatti|Argentina|TOQUE DE BALÓN|Boca Juniors',
      'Carlos Navarro Montoya|Argentina|PARADA|Boca Juniors', 'Óscar Córdoba|Colombia|REFLEJOS|Boca Juniors', 'José Ángel Iribar|España|PARADA|Athletic Club',
      'Paco Buyo|España|REFLEJOS|Real Madrid', "Michel Preud'homme|Bélgica|REFLEJOS|Benfica", 'Ivo Viktor|Checoslovaquia|PARADA|Dukla Praga',
      'Brad Friedel|Estados Unidos|PARADA|Blackburn Rovers', 'Shay Given|Irlanda|REFLEJOS|Newcastle United', 'David Seaman|Inglaterra|PARADA|Arsenal',
      'Mark Schwarzer|Australia|PARADA|Fulham', 'Alex Stepney|Inglaterra|PARADA|Manchester United', 'Bob Wilson|Escocia|PARADA|Arsenal',
      'Kasey Keller|Estados Unidos|REFLEJOS|Tottenham Hotspur', 'Antoni Ramallets|España|AGILIDAD|Barcelona', 'Salvador Sadurní|España|PARADA|Barcelona',
      'José Francisco Molina|España|TOQUE DE BALÓN|Atlético de Madrid', 'Mike Maignan|Francia|REFLEJOS|Milan', 'Marc-André ter Stegen|Alemania|TOQUE DE BALÓN|Barcelona',
    ],
  },
  LD: {
    legend: [
      'Paulo Ferreira|Portugal|DEFENSA|Chelsea', 'Alessandro Florenzi|Italia|RITMO|Roma', 'Héctor Bellerín|España|RITMO|Arsenal', 'Reece James|Inglaterra|FÍSICO|Chelsea',
      'João Cancelo|Portugal|REGATE|Manchester City', 'Jules Koundé|Francia|DEFENSA|Sevilla', 'Wim Suurbier|Países Bajos|RITMO|Ajax', 'Quique Flores|España|DEFENSA|Valencia',
      'Manuel Pablo|España|RITMO|Deportivo de La Coruña', 'Mario Gaspar|España|DEFENSA|Villarreal', 'Danilo|Brasil|DEFENSA|Juventus|||Danilo Luiz da Silva',
      'Thomas Meunier|Bélgica|RITMO|Paris Saint-Germain', 'Denzel Dumfries|Países Bajos|FÍSICO|Inter de Milán', 'Jeremie Frimpong|Países Bajos|RITMO|Bayer Leverkusen',
      'Pedro Porro|España|PASE|Tottenham Hotspur', 'Diogo Dalot|Portugal|RITMO|Manchester United',
    ],
    hero: ['Danny Simpson|Inglaterra|DEFENSA|Leicester City|Lateral del Leicester campeón de la Premier 2016.'],
    troll: ['Serge Aurier|Costa de Marfil|RITMO|Tottenham Hotspur', 'Martín Montoya|España|DEFENSA|Barcelona', 'Rafael da Silva|Brasil|RITMO|Manchester United'],
  },
  DFD: {
    legend: [
      'Dayot Upamecano|Francia|RITMO|Bayern de Múnich', 'Éder Militão|Brasil|RITMO|Real Madrid', 'Ronald Araújo|Uruguay|FÍSICO|Barcelona', 'Javi Navarro|España|FÍSICO|Sevilla',
      'Pablo Alfaro|España|FÍSICO|Sevilla', 'Christian Wörns|Alemania|DEFENSA|Borussia Dortmund', 'Thomas Helmer|Alemania|DEFENSA|Bayern de Múnich',
      'Martin Keown|Inglaterra|DEFENSA|Arsenal', 'Steve Bould|Inglaterra|DEFENSA|Arsenal', 'Rigobert Song|Camerún|FÍSICO|Camerún', 'Samuel Kuffour|Ghana|DEFENSA|Bayern de Múnich',
      'Nicolás Burdisso|Argentina|DEFENSA|Roma', 'José Chamot|Argentina|DEFENSA|Lazio', 'Jorge Bermúdez|Colombia|DEFENSA|Boca Juniors', 'Martín Cáceres|Uruguay|DEFENSA|Juventus',
    ],
    troll: ['Andoni Goikoetxea|España|FÍSICO|Athletic Club|Le llamaban "el carnicero de Bilbao".'],
  },
  DFI: {
    legend: [
      'Kim Min-jae|Corea del Sur|FÍSICO|Nápoles', 'Stefan de Vrij|Países Bajos|DEFENSA|Inter de Milán', 'Francesco Acerbi|Italia|DEFENSA|Lazio', 'Cristian Chivu|Rumanía|DEFENSA|Inter de Milán',
      'Daniel van Buyten|Bélgica|FÍSICO|Bayern de Múnich', 'Karl-Heinz Förster|Alemania|DEFENSA|Stuttgart', 'Slaven Bilić|Croacia|DEFENSA|West Ham United',
      'Igor Štimac|Croacia|DEFENSA|Hajduk Split', 'Vedran Ćorluka|Croacia|DEFENSA|Tottenham Hotspur',
    ],
  },
  LI: {
    legend: [
      'Ricardo Rodríguez|Suiza|PASE|Wolfsburgo', 'Kieran Tierney|Escocia|RITMO|Celtic', 'Gaël Clichy|Francia|RITMO|Arsenal', 'Antonio Benarrivo|Italia|DEFENSA|Parma',
      'Juan Bernat|España|RITMO|Bayern de Múnich', 'Lucas Digne|Francia|PASE|Everton',
    ],
    hero: ['Christian Fuchs|Austria|DEFENSA|Leicester City|Lateral del Leicester campeón de la Premier 2016.'],
  },
  MCD: {
    legend: [
      'Mikel Arteta|España|PASE|Arsenal', 'Martín Zubimendi|España|PASE|Real Sociedad', 'Aurélien Tchouaméni|Francia|FÍSICO|Real Madrid',
      'Wilfred Ndidi|Nigeria|DEFENSA|Leicester City', 'Jérémy Toulalan|Francia|DEFENSA|Olympique de Lyon', 'Javi García|España|DEFENSA|Benfica',
      'Uli Stielike|Alemania|DEFENSA|Real Madrid', 'Antonio Conte|Italia|FÍSICO|Juventus',
    ],
  },
  MC: {
    legend: [
      'Luis Enrique|España|FÍSICO|Barcelona|||Luis Enrique footballer', 'Guillermo Amor|España|PASE|Barcelona', 'Vicente del Bosque|España|PASE|Real Madrid',
      'Pirri|España|FÍSICO|Real Madrid|||Pirri footballer', 'Luis Suárez Miramontes|España|PASE|Barcelona|Balón de Oro 1960.', 'Luis del Sol|España|PASE|Real Madrid',
      'Juan Manuel Asensi|España|PASE|Barcelona', 'Jan Wouters|Países Bajos|FÍSICO|Ajax', 'Arnold Mühren|Países Bajos|PASE|Ajax', 'Arie Haan|Países Bajos|TIRO|Ajax',
      'Ray Wilkins|Inglaterra|PASE|Manchester United', 'Alan Ball|Inglaterra|FÍSICO|Everton', 'Tomáš Rosický|República Checa|PASE|Arsenal', 'Marek Hamšík|Eslovaquia|PASE|Nápoles',
      'Radja Nainggolan|Bélgica|FÍSICO|Roma', 'Ever Banega|Argentina|PASE|Sevilla', 'Sergej Milinković-Savić|Serbia|FÍSICO|Lazio', 'Dino Baggio|Italia|FÍSICO|Parma',
      'Carlo Ancelotti|Italia|PASE|Milan', 'Giuseppe Giannini|Italia|PASE|Roma', 'Olaf Thon|Alemania|PASE|Schalke 04', 'Steven Defour|Bélgica|FÍSICO|Standard de Lieja',
    ],
    hero: ['Jorge Burruchaga|Argentina|PASE|Argentina|Marcó el gol de la victoria en la final del Mundial 86.'],
  },
  MCO: {
    legend: [
      'Roberto Mancini|Italia|TIRO|Sampdoria', 'Teófilo Cubillas|Perú|TIRO|Alianza Lima', 'Valentino Mazzola|Italia|TIRO|Torino', 'Omar Sívori|Argentina|REGATE|Juventus',
      'Juan Alberto Schiaffino|Uruguay|PASE|Peñarol', 'Hidetoshi Nakata|Japón|PASE|Roma', 'Dejan Savićević|Montenegro|REGATE|Milan', 'Hakan Çalhanoğlu|Turquía|PASE|Inter de Milán',
      'Javier Pastore|Argentina|REGATE|Paris Saint-Germain', 'Shinji Kagawa|Japón|REGATE|Borussia Dortmund', 'Oscar|Brasil|PASE|Chelsea|||Oscar dos Santos Emboaba Júnior',
      'Juan Arango|Venezuela|TIRO|Mallorca', "Andrés D'Alessandro|Argentina|REGATE|River Plate", 'Djalminha|Brasil|REGATE|Deportivo de La Coruña',
      'Juninho Paulista|Brasil|REGATE|Middlesbrough', 'Christian Eriksen|Dinamarca|PASE|Tottenham Hotspur', 'Raúl García|España|FÍSICO|Atlético de Madrid',
      'Florian Wirtz|Alemania|REGATE|Bayer Leverkusen', 'Phil Foden|Inglaterra|REGATE|Manchester City', 'James Maddison|Inglaterra|PASE|Leicester City',
      'Cuauhtémoc Blanco|México|REGATE|América', 'Tostão|Brasil|PASE|Cruzeiro|||Tostão footballer', 'Florian Albert|Hungría|REGATE|Ferencváros', 'László Kubala|Hungría|REGATE|Barcelona',
    ],
    troll: ['Dele Alli|Inglaterra|REGATE|Tottenham Hotspur|De promesa mundial a... otra cosa.'],
  },
  EI: {
    legend: [
      'Brian Laudrup|Dinamarca|REGATE|Rangers', 'Marco Reus|Alemania|TIRO|Borussia Dortmund', 'Allan Simonsen|Dinamarca|REGATE|Borussia Mönchengladbach',
      'Douglas Costa|Brasil|REGATE|Bayern de Múnich', 'Nolito|España|REGATE|Celta de Vigo', 'Jack Grealish|Inglaterra|REGATE|Aston Villa',
      'Patrik Berger|República Checa|TIRO|Liverpool', 'Harry Kewell|Australia|REGATE|Leeds United', 'Damien Duff|Irlanda|REGATE|Chelsea',
    ],
    moment: ['Ademola Lookman|Nigeria|TIRO|Atalanta|Hat-trick en una final europea.|Final de la Europa League 2024 vs Bayer Leverkusen'],
  },
  ED: {
    legend: [
      'Carles Rexach|España|REGATE|Barcelona', 'Claudio Caniggia|Argentina|RITMO|Boca Juniors', 'Christian Pulisic|Estados Unidos|REGATE|Chelsea', 'Pablo Sarabia|España|PASE|Sevilla',
      'Ferran Torres|España|RITMO|Valencia', 'Jesús Corona|México|REGATE|Oporto', 'Jarrod Bowen|Inglaterra|TIRO|West Ham United', 'Johnny Rep|Países Bajos|TIRO|Ajax',
      'Tom Finney|Inglaterra|REGATE|Preston North End', 'Attilio Lombardo|Italia|RITMO|Sampdoria', 'Angelo Domenghini|Italia|TIRO|Inter de Milán',
      'Joseba Etxeberria|España|RITMO|Athletic Club', 'Ángel Correa|Argentina|REGATE|Atlético de Madrid', 'Simão Sabrosa|Portugal|REGATE|Benfica',
      'Takefusa Kubo|Japón|REGATE|Real Sociedad',
    ],
  },
  DC: {
    legend: [
      'Edin Džeko|Bosnia y Herzegovina|TIRO|Roma', 'Romelu Lukaku|Bélgica|FÍSICO|Inter de Milán', 'Diego Costa|España|FÍSICO|Atlético de Madrid',
      'Lautaro Martínez|Argentina|TIRO|Inter de Milán', 'Victor Osimhen|Nigeria|TIRO|Nápoles', 'Aritz Aduriz|España|FÍSICO|Athletic Club', 'Iago Aspas|España|TIRO|Celta de Vigo',
      'Raúl Tamudo|España|TIRO|Espanyol', 'Julio Salinas|España|TIRO|Barcelona', 'Pichichi|España|TIRO|Athletic Club|El goleador que da nombre al trofeo.||Rafael Moreno Pichichi',
      'Eric Cantona|Francia|TIRO|Manchester United|El King.', 'Ian Wright|Inglaterra|TIRO|Arsenal', 'Robbie Keane|Irlanda|TIRO|Tottenham Hotspur',
      'Andy Cole|Inglaterra|TIRO|Manchester United', 'Dwight Yorke|Trinidad y Tobago|TIRO|Manchester United', 'Sándor Kocsis|Hungría|TIRO|Barcelona',
      'Josef Bican|Austria|TIRO|Slavia Praga', 'Leônidas da Silva|Brasil|TIRO|Flamengo', 'Ademir de Menezes|Brasil|TIRO|Vasco da Gama', 'Vavá|Brasil|TIRO|Brasil|||Vavá footballer',
      'Marcelo Salas|Chile|TIRO|River Plate', 'Luis Hernández|México|TIRO|México|||Luis Hernández Mexican footballer', 'Jared Borgetti|México|TIRO|Santos Laguna',
      'Javier Hernández|México|RITMO|Manchester United|Chicharito.', 'Ángel Labruna|Argentina|TIRO|River Plate', 'Alberto Gilardino|Italia|TIRO|Milan',
      'Vincenzo Montella|Italia|TIRO|Roma', 'Antonio Di Natale|Italia|TIRO|Udinese', 'Gianluca Vialli|Italia|TIRO|Sampdoria', 'Giorgio Chinaglia|Italia|TIRO|Lazio',
      'Michael Owen|Inglaterra|RITMO|Liverpool|Balón de Oro 2001.',
    ],
    troll: [
      'Martín Palermo|Argentina|TIRO|Boca Juniors|Falló tres penaltis en un mismo partido de Copa América (1999).',
      'Darwin Núñez|Uruguay|RITMO|Liverpool|Capaz de fallar a puerta vacía y de marcar lo imposible.',
      'Emmanuel Adebayor|Togo|FÍSICO|Arsenal|Cruzó el campo para celebrarle un gol a su exafición.',
    ],
  },
};
if (typeof module !== 'undefined' && module.exports) module.exports = D;
else (root.SF_MOM_DATA = root.SF_MOM_DATA || []).push(D);
})(typeof window !== 'undefined' ? window : globalThis);
