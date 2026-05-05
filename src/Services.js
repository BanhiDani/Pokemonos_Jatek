export default class Services {
  async fetchPlayerImage() {
    const res = await fetch("https://pokeapi.co/api/v2/pokemon/12/");
    const data = await res.json();

    return data.sprites.front_default;
  }
}