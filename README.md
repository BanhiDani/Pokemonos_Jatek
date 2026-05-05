

Ez egy egyszerű böngészőben futó játék, ahol a játékos egy karaktert irányít, és célja, hogy minél gyorsabban felvegye a pályán megjelenő itemeket.

Ha nem sikerül időben felvenni az itemet, a játékos életereje csökken.

Játék mechanika
A játékos:
nyilakkal mozog
SPACE-szel veszi fel az itemet
Item:
random helyen spawnol
5–10 másodpercig marad
ha nem veszed fel -> -10 HP
Játék vége:
ha HP = 0
kiírja:
pontszám
játékidő
Architektúra

A projekt osztály alapú felépítést használ:

Fájl struktúra
/src
  index.js        # belépési pont
  Game.js         # fő vezérlő (game loop)
  Jatekos.js      # játékos logika
  JatekTer.js     # pálya kezelés
  Item.js         # item logika
  Services.js     # API hívások
Game Loop

A játék requestAnimationFrame-et használ:

Input -> Update -> Render

Prompt: 

"Szeretnék egy játékot csinálni Javascriptben ami egy weboldalon fog megjelenni a lényege hogy egy játéktéren belül random helyeken megjelenik egy item amit a karakterünkel fel kell vennünk (space gombbal) minél gyorsabban különben a 100 életerőnkből sebződünk 10 egységet (kb 5-10 mp-n belül ez attól függ milyen gyorsan tudunk menni a karakterrel). A karakterünket a nyilakkal tudjuk majd mozgatni. A karakter és a tárgy ugyanúgy egy kép lesz a tárgy nem tud mozogni a karaktert pedig mi irányítjuk a játék akkor ér véget amikor a karakterünknek elfogy az élete olyankor pedig kiírja mennyi pontot gyűjtöttünk (azaz mennyi itemet vettünk fel) és mennyi volt a játékidő. A jatekos képét egy fetchel kell megcsinálni egy már létező api-ból Maga a kód része: belépési pont: index.js Services osztály Példányosítjuk a Játékteret és a Services-t Jatekos osztály: adattagok: elet: int, pont:int helyzet{x:int, y:int}, kep:String tagfüggvények: megjelenit(), felvesz() JatekTer osztály: adattagok: meret{hossz:int, szelesseg:int} tagfüggvények: karakterMozgas() egyelőre eddig jutottam szóval most tervezd meg nekem egyelőre kód nélkül legyen meg az alapzata a váza mindene hogy elkezdhessünk kódolni és ha ez megvan elkezdjük kódban a kivitelezését szóval amit írsz azt jegyezd meg"



Állapotok:

menu
running
gameover
Irányítás
Gomb	Funkció
Mozgás
SPACE	Item felvétel / játék indítás
API használat

A játékos képe egy külső API-ból érkezik:

Services.fetchPlayerImage()
Futtatás
Nyisd meg az index.html fájlt böngészőben

vagy (ajánlott):

npx live-server
Tipikus hibák
Jatekos is not defined
hiányzó import
kép nem tölt be
API URL hibás
mozgás nem működik
key event nincs kezelve
Továbbfejlesztési ötletek
animációk
hangok
több item típus
nehézségi szintek
leaderboard
Készítette: Bánhidi Dániel

