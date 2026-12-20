// Cada rota aponta para a mensagem do canal de rollouts. "#2" é a segunda mensagem do mesmo minuto.
const ataqueDefesa = (a, d) => [["Ataque", a], ["Defesa", d]];
const MAPAS = [
  { n: "Arakko", r: ataqueDefesa("06/08/2026 04:59", "06/08/2026 05:01") },
  { n: "Birnin T'Challa", r: [["Warrior Falls", "06/08/2026 07:46"], ["Stellar Spaceport", "06/08/2026 07:47"], ["Imperial Institute of Science", "06/08/2026 07:47#2"]] },
  { n: "Celestial Husk", r: [["Celestial Vault", "06/08/2026 08:36"], ["Celestial Hand", "06/08/2026 08:37"], ["Celestial Codex", "06/08/2026 08:37#2"]] },
  { n: "Central Park", r: ataqueDefesa("06/08/2026 04:53", "06/08/2026 04:56") },
  { n: "Hall of Djalia", r: ataqueDefesa("06/08/2026 07:14", "06/08/2026 07:16") },
  { n: "Hell's Heaven", r: [["Super-Soldier Factory", "06/08/2026 07:41", "A mesa fica sempre do lado da rota. Use como referência."], ["Frozen Airfield", "06/08/2026 07:42"], ["Eldritch Monument", "06/08/2026 07:42#2"]] },
  { n: "K'un-Lun", r: ataqueDefesa("06/08/2026 07:05", "06/08/2026 07:06") },
  { n: "Klyntar", r: ataqueDefesa("06/08/2026 05:09", "06/08/2026 05:10") },
  { n: "Krakoa", r: [["The Grove", "06/08/2026 07:35"], ["Cradle", "06/08/2026 07:36"], ["Carousel", "06/08/2026 07:36#2"]] },
  { n: "Lower Manhattan", r: ataqueDefesa("06/08/2026 05:07", "06/08/2026 05:08") },
  { n: "Midtown", r: ataqueDefesa("06/08/2026 05:11", "06/08/2026 05:11#2") },
  { n: "Museum of Contemplation", r: ataqueDefesa("06/08/2026 07:28", "06/08/2026 07:29") },
  { n: "Royal Palace", r: [["Throne Room", "03/10/2026 02:45"], ["Odin's Archive", "03/10/2026 02:46"], ["Bifrost Garden", "03/10/2026 02:46#2"]] },
  { n: "Shin-Shibuya", r: ataqueDefesa("07/08/2026 09:21", "07/08/2026 09:22") },
  { n: "Thebes", r: ataqueDefesa("07/08/2026 09:32", "07/08/2026 09:32#2") },
  { n: "The God Quarry", r: [["Halls of All-Knowing", "03/10/2026 02:37"], ["House of Ideas", "03/10/2026 02:39"], ["Confessional Eternity", "03/10/2026 02:41"]] },
  { n: "Tokyo 2099", r: ataqueDefesa("06/08/2026 07:23", "06/08/2026 07:26") },
  { n: "Yggdrasill Path", r: ataqueDefesa("06/08/2026 05:05", "06/08/2026 05:06") },
];
