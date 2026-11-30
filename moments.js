// Modo "Momentos históricos": sin valoraciones. Por posición hay 5 tipos:
//   goat   = el mejor de la historia en su posición
//   legend = leyenda
//   hero   = héroe de un título o de una noche
//   moment = prime exacto: el jugador en un partido concreto
//   troll  = troll
// Formato: 'Nombre|País|CARACTERÍSTICA|frase al revelar|partido (solo prime exacto)|búsqueda wikipedia (opcional)'
(function (root) {
const RAW = {
  POR: {
    goat: ['Lev Yashin|Unión Soviética|AGILIDAD|La Araña Negra. Único portero con Balón de Oro.', 'Gianluigi Buffon|Italia|PARADA|Más de 25 años en la élite y campeón del mundo.', 'Manuel Neuer|Alemania|TOQUE DE BALÓN|Inventó al portero-líbero.'],
    legend: ['Iker Casillas|España|REFLEJOS|San Iker: Mundial, dos Eurocopas y tres Champions.', 'Oliver Kahn|Alemania|REFLEJOS|El Titán. Balón de Oro del Mundial 2002.', 'Peter Schmeichel|Dinamarca|AGILIDAD|Euro 92 y triplete con el United.'],
    hero: ['Jerzy Dudek|Polonia|AGILIDAD|Bailó en la tanda de Estambul 2005 y ganó la Champions.', 'Emiliano Martínez|Argentina|PARADA|Paradón en el 123 de la final de Qatar y campeón del mundo.', 'Rui Patrício|Portugal|PARADA|Sostuvo a Portugal en la final de la Euro 2016.'],
    moment: ['Thibaut Courtois|Bélgica|PARADA|Paró todo lo que le tiró el Liverpool.|Final de la Champions 2022 vs Liverpool', 'Tim Howard|Estados Unidos|REFLEJOS|16 paradas, récord en un partido de Mundial.|Octavos del Mundial 2014 vs Bélgica|Tim Howard soccer goalkeeper', 'Guillermo Ochoa|México|REFLEJOS|Le cerró la portería a Neymar y compañía.|Mundial 2014 vs Brasil (0-0)'],
    troll: ['Loris Karius|Alemania|PARADA|Kiev 2018. Benzema y Bale aún le mandan flores.', 'Kepa Arrizabalaga|España|TOQUE DE BALÓN|Se negó a ser cambiado en una final.', 'Massimo Taibi|Italia|PARADA|Le marcaron entre las piernas a cámara lenta.'],
  },
  LD: {
    goat: ['Cafu|Brasil|RITMO|Único en jugar tres finales de Mundial seguidas.|Cafu Brazilian footballer', 'Philipp Lahm|Alemania|DEFENSA|Capitán campeón del mundo 2014.', 'Dani Alves|Brasil|PASE|El jugador con más títulos de la historia.'],
    legend: ['Carlos Alberto Torres|Brasil|DEFENSA|Capitán del Brasil de 1970.', 'Javier Zanetti|Argentina|FÍSICO|Il Capitano del triplete del Inter.', 'Djalma Santos|Brasil|DEFENSA|Bicampeón del mundo 1958 y 1962.'],
    hero: ['Gonzalo Montiel|Argentina|DEFENSA|Marcó el penalti que dio el Mundial 2022 a Argentina.', 'Benjamin Pavard|Francia|DEFENSA|Volea imposible en Kazán y campeón del mundo 2018.', 'Branislav Ivanović|Serbia|FÍSICO|Cabezazo en el descuento para ganar la final de la Europa League 2013.'],
    moment: ['Trent Alexander-Arnold|Inglaterra|PASE|Sacó un córner rápido mientras el Barça se despistaba.|Semifinal de la Champions 2019 vs Barcelona (4-0)', 'Dani Carvajal|España|DEFENSA|Abrió la final con un cabezazo.|Final de la Champions 2024 vs Dortmund', 'Lilian Thuram|Francia|DEFENSA|Sus dos únicos goles con Francia, para llegar a la final.|Semifinal del Mundial 1998 vs Croacia'],
    troll: ['Douglas Pereira|Brasil|RITMO|El fichaje más misterioso del Barça.|Douglas Pereira dos Santos footballer Barcelona', 'Aaron Wan-Bissaka|Inglaterra|DEFENSA|Defiende como un pulpo, ataca como un pulpo fuera del agua.', 'Phil Neville|Inglaterra|DEFENSA|Su penalti en el 89 echó a Inglaterra de la Euro 2000.'],
  },
  DFD: {
    goat: ['Franz Beckenbauer|Alemania|PASE|Der Kaiser. Campeón como jugador y como seleccionador.', 'Franco Baresi|Italia|DEFENSA|El líbero total del Milan.', 'Fabio Cannavaro|Italia|DEFENSA|Balón de Oro 2006 siendo defensa.'],
    legend: ['Carles Puyol|España|DEFENSA|El capitán del Barça de Guardiola.', 'Bobby Moore|Inglaterra|DEFENSA|Capitán de Inglaterra campeona en 1966.', 'Fernando Hierro|España|DEFENSA|Central goleador y capitán blanco.'],
    hero: ['Marco Materazzi|Italia|FÍSICO|Gol y provocación en la final de Berlín 2006.', 'Laurent Blanc|Francia|DEFENSA|Gol de oro ante Paraguay camino del Mundial 98.', 'Diego Godín|Uruguay|DEFENSA|Cabezazo en el Camp Nou que dio la Liga 2014 al Atleti.'],
    moment: ['Sergio Ramos|España|DEFENSA|El cabezazo del 92:48.|Final de la Champions 2014 vs Atlético', 'Pepe|Portugal|DEFENSA|Elegido mejor jugador de la final.|Final de la Euro 2016 vs Francia|Pepe Portuguese footballer Real Madrid', 'Alessandro Nesta|Italia|DEFENSA|Un muro durante 120 minutos y penalti en la tanda.|Final de la Champions 2003 vs Juventus'],
    troll: ['Phil Jones|Inglaterra|FÍSICO|Sus caras en el campo son patrimonio de internet.', 'David Luiz|Brasil|TIRO|Capitán en el 7-1. Lo dice todo.', 'Shkodran Mustafi|Alemania|DEFENSA|Errores con recopilatorio propio.'],
  },
  DFI: {
    goat: ['Paolo Maldini|Italia|DEFENSA|25 años en el Milan. Cinco Copas de Europa.', 'Gaetano Scirea|Italia|DEFENSA|El caballero del fútbol. Campeón del mundo 82.', 'Daniel Passarella|Argentina|DEFENSA|Capitán campeón del mundo en 1978.'],
    legend: ['Gerard Piqué|España|DEFENSA|Mundial, Euro y tres Champions.', 'Giorgio Chiellini|Italia|FÍSICO|Campeón de Europa 2020.', 'Marcel Desailly|Francia|FÍSICO|La Roca. Mundial 98 y Euro 2000.'],
    hero: ['Jamie Carragher|Inglaterra|DEFENSA|Jugó la prórroga de Estambul 2005 con calambres.', 'Eric Abidal|Francia|DEFENSA|Levantó la Champions 2011 tras superar una enfermedad.', 'Ronald Koeman|Países Bajos|TIRO|Su falta en Wembley dio la primera Copa de Europa al Barça.'],
    moment: ['Virgil van Dijk|Países Bajos|FÍSICO|Elegido mejor jugador de la final.|Final de la Champions 2019 vs Tottenham', 'Leonardo Bonucci|Italia|PASE|Marcó el empate en Wembley.|Final de la Euro 2020 vs Inglaterra', 'Mats Hummels|Alemania|DEFENSA|Cabezazo para meter a Alemania en semis.|Cuartos del Mundial 2014 vs Francia'],
    troll: ['Harry Maguire|Inglaterra|FÍSICO|80 millones de libras de memes.', 'Marcos Rojo|Argentina|DEFENSA|Tatuajes y entradas a destiempo.', 'Dante|Brasil|DEFENSA|Estuvo en el 7-1. Ya está.|Dante Bonfim Costa footballer'],
  },
  LI: {
    goat: ['Roberto Carlos|Brasil|TIRO|Un tiro libre suyo desafió las leyes de la física.', 'Nílton Santos|Brasil|DEFENSA|La Enciclopedia del fútbol.', 'Giacinto Facchetti|Italia|RITMO|Inventó al lateral goleador.'],
    legend: ['Marcelo|Brasil|REGATE|Cinco Champions.|Marcelo Vieira footballer', 'Bixente Lizarazu|Francia|RITMO|Mundial 98, Euro 2000 y Champions.', 'Paul Breitner|Alemania|TIRO|Campeón del mundo 1974.'],
    hero: ['Fabio Grosso|Italia|RITMO|Gol en semis y penalti decisivo en la final de 2006.', 'Andreas Brehme|Alemania|TIRO|Penalti decisivo en la final de Italia 90.', 'Ashley Cole|Inglaterra|RITMO|Marcó en la tanda que dio la Champions 2012 al Chelsea.'],
    moment: ['Jordi Alba|España|RITMO|Carrera de 70 metros y gol.|Final de la Euro 2012 vs Italia (4-0)', 'Alphonso Davies|Canadá|RITMO|Dejó sentado a medio Barça antes del gol de Kimmich.|Cuartos de la Champions 2020 vs Barcelona (8-2)', 'Theo Hernández|Francia|RITMO|Gol acrobático a los cinco minutos.|Semifinal del Mundial 2022 vs Marruecos'],
    troll: ['Junior Firpo|España|RITMO|El heredero de Jordi Alba durante cinco minutos.', 'Alberto Moreno|España|RITMO|Un clásico de los vídeos de errores en Liverpool.', 'Fábio Coentrão|Portugal|RITMO|30 millones en el banquillo.'],
  },
  MCD: {
    goat: ['Sergio Busquets|España|PASE|El pivote perfecto. Lo ganó todo.', 'Claude Makélélé|Francia|DEFENSA|Tiene una posición con su nombre.', 'Patrick Vieira|Francia|FÍSICO|Capitán de los Invencibles.'],
    legend: ['Roy Keane|Irlanda|FÍSICO|Capitán con mala leche del United.', 'Dunga|Brasil|DEFENSA|Capitán de Brasil campeona en 1994.|Dunga footballer', 'Didier Deschamps|Francia|DEFENSA|Capitán campeón del mundo en 1998.'],
    hero: ['Gennaro Gattuso|Italia|FÍSICO|Pulmón de Italia campeona del mundo 2006.', 'Marcos Senna|España|TIRO|Ancla de la España campeona de la Euro 2008.', 'Javier Mascherano|Argentina|DEFENSA|Su cruce a Robben en el 90 llevó a Argentina a la final de 2014.'],
    moment: ['Fernando Redondo|Argentina|PASE|El taconazo de Old Trafford.|Cuartos de la Champions 2000 vs Manchester United', 'Rodri|España|PASE|El gol que dio la Champions al City.|Final de la Champions 2023 vs Inter|Rodri Spanish footballer Manchester City', "N'Golo Kanté|Francia|FÍSICO|Elegido mejor jugador de la final.|Final de la Champions 2021 vs Manchester City|N'Golo Kanté footballer"],
    troll: ['Alex Song|Camerún|PASE|Vino al Barça a hacer turismo de lujo.', 'Fred|Brasil|FÍSICO|Fred y McTominay: los "McFred".|Fred Brazilian footballer Manchester United', 'Eric Djemba-Djemba|Camerún|FÍSICO|"Tan malo que le pusieron el nombre dos veces."'],
  },
  MC: {
    goat: ['Xavi Hernández|España|PASE|Cerebro de Terrassa. Nunca perdía un pase.', 'Luka Modrić|Croacia|PASE|Balón de Oro 2018 y seis Champions.', 'Toni Kroos|Alemania|PASE|Nunca falló un pase. Literal.'],
    legend: ['Steven Gerrard|Inglaterra|TIRO|El capitán de Estambul 2005.', 'Frank Lampard|Inglaterra|TIRO|Centrocampista con más de 200 goles.', 'Paul Scholes|Inglaterra|PASE|Xavi decía que era el mejor.'],
    hero: ['Andrés Iniesta|España|REGATE|Minuto 116 en Johannesburgo: campeones del mundo.', 'Mikel Merino|España|FÍSICO|Cabezazo en el 119 para eliminar a Alemania en la Euro 2024.', 'Paul Pogba|Francia|FÍSICO|Gol en la final del Mundial 2018.'],
    moment: ['Andrea Pirlo|Italia|PASE|El penalti a lo Panenka en la tanda.|Cuartos de la Euro 2012 vs Inglaterra', 'Bastian Schweinsteiger|Alemania|PASE|Acabó ensangrentado y campeón.|Final del Mundial 2014 vs Argentina', 'Michael Ballack|Alemania|TIRO|Marcó el gol de la clasificación sabiendo que estaba sancionado para la final.|Semifinal del Mundial 2002 vs Corea del Sur'],
    troll: ['Arthur Melo|Brasil|PASE|Del "nuevo Xavi" al "nuevo misterio".', 'André Gomes|Portugal|PASE|Fichado como estrella, recordado por los pitos.', 'Anderson|Brasil|FÍSICO|Fichado como estrella... y acabó siendo famoso por su peso.|Anderson Luís de Abreu Oliveira'],
  },
  MCO: {
    goat: ['Diego Maradona|Argentina|REGATE|La Mano de Dios y el Gol del Siglo.', 'Zinedine Zidane|Francia|REGATE|Volea en Glasgow y dos cabezazos en una final mundialista.', 'Johan Cruyff|Países Bajos|REGATE|Inventó el fútbol moderno.'],
    legend: ['Michel Platini|Francia|PASE|Tres Balones de Oro seguidos.', 'Francesco Totti|Italia|PASE|Il Capitano de la Roma para siempre.', 'Juan Román Riquelme|Argentina|PASE|El último 10 clásico.'],
    hero: ['Mario Götze|Alemania|REGATE|Salió del banquillo y decidió la final del Mundial 2014.', 'Lars Ricken|Alemania|TIRO|Vaselina con su primer toque en la final de Champions 1997.', 'Dani Olmo|España|REGATE|Salvó un gol en la línea camino de la Euro 2024.'],
    moment: ['Kaká|Brasil|RITMO|Volvió loca a la defensa del United.|Semifinal de la Champions 2007 vs Manchester United|Kaká footballer', 'Wesley Sneijder|Países Bajos|PASE|Dos goles para eliminar a Brasil.|Cuartos del Mundial 2010 vs Brasil', 'James Rodríguez|Colombia|TIRO|Control con el pecho y volea al larguero y dentro.|Octavos del Mundial 2014 vs Uruguay'],
    troll: ['Kerlon|Brasil|REGATE|Inventó el regate de la foca. Nadie sabe qué pasó después.|Kerlon Brazilian footballer seal dribble', 'Freddy Adu|Estados Unidos|REGATE|Iba a ser el nuevo Pelé con 14 años.', 'Hachim Mastour|Marruecos|REGATE|Un crack de los toques en YouTube.'],
  },
  EI: {
    goat: ['Cristiano Ronaldo|Portugal|TIRO|Cinco Balones de Oro. SIUUU.', 'Ronaldinho|Brasil|REGATE|El jogo bonito hecho persona.', 'Thierry Henry|Francia|RITMO|Va va voom.'],
    legend: ['Neymar|Brasil|REGATE|Regates, magia y espectáculo.', 'Rivaldo|Brasil|TIRO|Balón de Oro 1999 y campeón del mundo 2002.', 'Ryan Giggs|Gales|REGATE|El gol de la camiseta al aire en 1999.'],
    hero: ['Kingsley Coman|Francia|RITMO|Marcó a su ex el gol de la final de Champions 2020.', 'Nico Williams|España|RITMO|Gol en la final de la Euro 2024.', 'Luis García|España|TIRO|El gol fantasma al Chelsea y campeón en Estambul 2005.'],
    moment: ['Eden Hazard|Bélgica|REGATE|Imparable para eliminar a Brasil.|Cuartos del Mundial 2018 vs Brasil', 'Vinícius Júnior|Brasil|REGATE|Marcó el único gol de la final.|Final de la Champions 2022 vs Liverpool', 'Ángel Di María|Argentina|REGATE|Penalti provocado, gol y baile a Francia.|Final del Mundial 2022 vs Francia'],
    troll: ['Bebé|Portugal|RITMO|Ferguson lo fichó sin verlo jugar.|Bebé Portuguese footballer Manchester United', 'Denílson|Brasil|REGATE|El fichaje más caro del mundo en 1998... para el Betis.|Denílson de Oliveira Araújo', 'Gervinho|Costa de Marfil|RITMO|Su frente tiene más fama que sus goles.'],
  },
  ED: {
    goat: ['Lionel Messi|Argentina|REGATE|Ocho Balones de Oro.', 'Garrincha|Brasil|REGATE|La alegría del pueblo.', 'Arjen Robben|Países Bajos|REGATE|Todos saben lo que va a hacer. Nadie lo para.'],
    legend: ['Luís Figo|Portugal|REGATE|Le tiraron una cabeza de cochinillo.', 'David Beckham|Inglaterra|PASE|Centros con escuadra y cartabón.', 'Mohamed Salah|Egipto|TIRO|El Faraón de Anfield.'],
    hero: ['Gareth Bale|Gales|RITMO|Chilena en la final de Kiev 2018.', 'Steve McManaman|Inglaterra|REGATE|Volea en la final de la Novena, en 2000.', 'Lucas Moura|Brasil|RITMO|Hat-trick en Ámsterdam para meter al Tottenham en la final de 2019.'],
    moment: ['Lamine Yamal|España|REGATE|Golazo a la escuadra con 16 años.|Semifinal de la Euro 2024 vs Francia', 'Rodrygo|Brasil|REGATE|Dos goles en dos minutos para remontar.|Semifinal de la Champions 2022 vs Manchester City|Rodrygo footballer', 'Bernardo Silva|Portugal|REGATE|Doblete para tumbar al campeón.|Semifinal de la Champions 2023 vs Real Madrid (4-0)'],
    troll: ['Jesé Rodríguez|España|RITMO|Iba a ser el nuevo Cristiano. Fue el nuevo Jey M.', 'Adama Traoré|España|RITMO|Brazos aceitados para que no le agarren. Centros... otro día.', 'Antony|Brasil|REGATE|El giro de 360º sin sentido.|Antony Brazilian footballer'],
  },
  DC: {
    goat: ['Pelé|Brasil|TIRO|Tres Mundiales. O Rei.|Pelé', 'Ronaldo Nazário|Brasil|REGATE|El Fenómeno. Dos Mundiales y dos Balones de Oro.', 'Gerd Müller|Alemania|TIRO|Der Bomber.'],
    legend: ['Marco van Basten|Países Bajos|TIRO|Volea imposible en la final de la Euro 88.', 'Romário|Brasil|TIRO|Campeón del mundo 1994.|Romário footballer', 'Raúl González|España|TIRO|El 7 del Madrid. Beso al anillo.'],
    hero: ['Éder|Portugal|FÍSICO|El zapatazo que hizo campeona a Portugal en la Euro 2016.|Éder Portuguese footballer Euro 2016', 'Ole Gunnar Solskjær|Noruega|TIRO|Gol en el descuento de la final de Champions 1999.', 'Fernando Torres|España|RITMO|Gol de la final de la Euro 2008.'],
    moment: ['Diego Milito|Argentina|TIRO|Los dos goles de la final.|Final de la Champions 2010 vs Bayern', 'Robert Lewandowski|Polonia|TIRO|Cuatro goles al Real Madrid.|Semifinal de la Champions 2013 vs Real Madrid (4-1)', 'Kylian Mbappé|Francia|RITMO|Hat-trick en una final de Mundial.|Final del Mundial 2022 vs Argentina'],
    troll: ['Nicklas Bendtner|Dinamarca|TIRO|Se autoproclamó uno de los mejores delanteros del mundo.', 'Emile Heskey|Inglaterra|FÍSICO|Delantero centro con el gol como opcional.', 'Carlos Kaiser|Brasil|FÍSICO|Futbolista profesional 20 años... casi sin jugar un partido.|Carlos Kaiser footballer'],
  },
};

const MOMENTS = {};
for (const [pos, tiers] of Object.entries(RAW)) {
  MOMENTS[pos] = [];
  for (const [tier, list] of Object.entries(tiers)) {
    for (const line of list) {
      const f = line.split('|');
      // Solo el "prime exacto" lleva partido; en el resto el 5º campo es la búsqueda de la foto
      const [name, nat, attr, bio] = f;
      const match = tier === 'moment' ? f[4] : '';
      const q = tier === 'moment' ? f[5] : f[4];
      MOMENTS[pos].push({ name, tier, nat, attr, bio, match, q: q || `${name} footballer` });
    }
  }
}
const MOMENT_TIERS = ['goat', 'legend', 'hero', 'moment', 'troll'];

const DATA = { MOMENTS, MOMENT_TIERS };
if (typeof module !== 'undefined' && module.exports) module.exports = DATA;
else root.SF_MOMENTS = DATA;
})(typeof window !== 'undefined' ? window : globalThis);
