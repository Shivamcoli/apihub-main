import { readFile } from "fs/promises";

const loadJson = async (relativePath) => {
  const fileUrl = new URL(relativePath, import.meta.url);
  const fileContents = await readFile(fileUrl, "utf8");
  return JSON.parse(fileContents);
};

const booksJson = await loadJson("./books.json");
const catsJson = await loadJson("./cats.json");
const dogsJson = await loadJson("./dogs.json");
const mealsJson = await loadJson("./meals.json");
const quotesJson = await loadJson("./quotes.json");
const randomJokesJson = await loadJson("./randomjoke.json");
const randomProductsJson = await loadJson("./randomproduct.json");
const randomUsersJson = await loadJson("./randomuser.json");
const nseStocksJson = await loadJson("./nse-stocks.json");
const statusCodesJson = await loadJson("./status-codes.json");
const channelJson = await loadJson("./youtube/channel.json");
const commentsJson = await loadJson("./youtube/comments.json");
const playlistItemsJson = await loadJson("./youtube/playlistitems.json");
const playlistsJson = await loadJson("./youtube/playlists.json");
const videosJson = await loadJson("./youtube/videos.json");

export {
  booksJson,
  catsJson,
  dogsJson,
  mealsJson,
  quotesJson,
  randomJokesJson,
  randomProductsJson,
  randomUsersJson,
  nseStocksJson,
  statusCodesJson,
  channelJson,
  commentsJson,
  playlistItemsJson,
  playlistsJson,
  videosJson,
};
