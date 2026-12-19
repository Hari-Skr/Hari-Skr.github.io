# Editing portfolio copy

Give the writer a page and section. The writer edits existing copy values in the matching JSON files under `src/content/`. Components, styles, HTML, configuration, data adapters, and schema changes belong to the frontend agent. The writer may read those files to check how the copy renders.

If the copy needs a UI or schema change, tell Hari which page and section it affects, what needs to change, and why. Hari will pass the request to the frontend agent. Continue with any copy edits that fit the existing interface.

| Scope | Files |
| --- | --- |
| Shared facts | shared/profile.json for contact and summary points, shared/education.json, shared/experience.json, shared/projects.json, shared/certifications.json and shared/skillGroups.json |
| Original site at / | portfolio/ contains files named after components. Use TypingHeadline.json for rotating lines, HeroLossLandscape.json for the process and LinearLayerStage.json for skills and project labels. |
| Atlas introduction and map | atlas/identity.json for the introduction, process heading and chess URL, atlas/sections.json for section labels and hints, atlas/atlas.json for navigation and controls |
| Atlas details | atlas/AtlasBranches.json for school, mentoring, university and contact labels, atlas/AtlasSkills.json for skills, atlas/decisions.json for the process, atlas/handshake.json for the conversation and atlas/interests.json for personal copy |
| Atlas summaries | atlas/projectNotes.json and atlas/roleNotes.json use the IDs from shared/projects.json and shared/experience.json. Keep leading zeros. |
| Browser titles and description | Each page has a metadata.json. Reload the page after editing metadata. |

Write plain text with JSON double quotes. Use \n for an intentional line break. Preserve IDs, keys, array order, icon names and data types. A shared change can affect both pages. Keep URLs and factual details intact unless a correction is requested. The frontend derives numbering, punctuation between fields and layout. Check the surrounding component for fragments rendered together and keep accessible labels consistent with visible text.

## Side quests library

In [interests.json](atlas/interests.json), find Entertainment’s `library`. Add films to `items` under “Malayalam” and shows to `items` under “Series”. Marimayam stays featured above the Malayalam film list. In “Movies”, find the desired group in `collections` and append to its `items`. Counts update automatically. Gaming has its own `items` list, a `feature` and a `throwback`.

Each entry needs a `name`. Use `image` for a filename in [public/side-quests](../../public/side-quests) and set `wide` to `true` for landscape artwork. An optional `caption` appears below the name. Add `favourite` set to `true` to put a star beside the caption. A shelf’s `placeholder` appears when its list is empty. Anime pairs a `feature` with a `companion` cover. Keep the `reaction` GIF and its static `still` together for reduced motion.

Each YouTube group lists channels with a `name`, avatar filename in `image` and channel `url`. The Chess profile lives in `identity.chess`. The overview invitation lives in `identity.offDuty`, and the map label lives in `sections.json`.

An interest’s optional `meme` appears alongside its details. Keep the English setup, Malayalam line, image filename and alt text together. The Trivandrum joke on both homepages uses `locationJoke` in [profile.json](shared/profile.json).

### Artwork sources

- TVmaze posters for [Supernatural](https://static.tvmaze.com/uploads/images/medium_portrait/445/1114097.jpg), [The Big Bang Theory](https://static.tvmaze.com/uploads/images/medium_portrait/173/433868.jpg), [Brooklyn Nine-Nine](https://static.tvmaze.com/uploads/images/medium_portrait/402/1007484.jpg), [The Boys](https://static.tvmaze.com/uploads/images/medium_portrait/619/1547768.jpg). Film posters for [Oblivion](https://upload.wikimedia.org/wikipedia/en/2/2e/Oblivion2013Poster.jpg) and [Edge of Tomorrow](https://image.tmdb.org/t/p/w342/uUHvlkLavotfGsNtosDy8ShsIYF.jpg).
- Malayalam comedy stills for [Trivandrum](https://images.mubicdn.net/images/film/138909/cache-153376-1516694771/image-w1280.jpg), [Gaming](https://memes.digitalmalayali.in/assets/images/pulival-kalyanam-salim-kumar-cooling-glasses.jpg), [YouTube](https://memes.digitalmalayali.in/assets/images/salim-kumar-shocked-fire-force-pulival-kalyanam.jpg), [Chess](https://akm-img-a-in.tosshub.com/lingo/itml/images/photo_gallery/202308/ram_5.jpg), [Puzzles](https://images.filmibeat.com/ml/img/2013/12/17-1387281124-jagathy-yodha.jpg), [Sleep](https://i.pinimg.com/originals/e3/13/82/e31382c52a86db3723bf77e34c34bd9f.jpg). The location joke refers to [Akkare Akkare Akkare](https://www.youtube.com/watch?v=3WJQ3b0LqnE).

- TMDB posters for [Doctor Strange](https://image.tmdb.org/t/p/w342/uGBVj3bEbCoZbDjjl9wTxcygko1.jpg), [Infinity War](https://image.tmdb.org/t/p/w342/7WsyChQLEftFiDOVTGkv3hFpyyt.jpg), [Civil War](https://image.tmdb.org/t/p/w342/rAGiXaUfPzY7CDEyNKUofk3Kw2e.jpg), [Guardians of the Galaxy](https://image.tmdb.org/t/p/w342/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg), [Loki](https://image.tmdb.org/t/p/w342/voHUmluYmKyleFkTu3lOXQG702u.jpg), [Man of Steel](https://image.tmdb.org/t/p/w342/7rIPjn5TUK04O25ZkMyHrGNPgLx.jpg), [Zack Snyder’s Justice League](https://image.tmdb.org/t/p/w342/tnAuB8q5vv7Ax9UAEje5Xi4BXik.jpg), [The Dark Knight Rises](https://image.tmdb.org/t/p/w342/hr0L2aueqlP2BYUblTTjmtn0hw4.jpg), [Marimayam](https://image.tmdb.org/t/p/w342/k8NMG0yV7xhqPlDHS1wXVRTYHe1.jpg).
- Steam covers for [Black Flag](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/242050/library_600x900.jpg), [GTA V](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/271590/library_600x900.jpg), [San Andreas](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12120/library_600x900.jpg), [Vice City](https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/12110/library_600x900.jpg). The [Road Rash cover](https://upload.wikimedia.org/wikipedia/en/8/8b/Road_Rash_3DO_Cover.jpg) comes from Wikipedia.
- [Castlevania](https://static.tvmaze.com/uploads/images/medium_portrait/316/790637.jpg) from TVmaze, [Nocturne](https://upload.wikimedia.org/wikipedia/en/e/e9/Castlevania_Nocturne_Season_1_%282023%29_poster.jpg) from Wikipedia and the [math cat GIF](https://media0.giphy.com/media/GBKGjbjpZlRw00R6GM/100w.gif) and [still](https://media0.giphy.com/media/GBKGjbjpZlRw00R6GM/100w_s.gif) from GIPHY.

The profile images come from the YouTube channels linked in the JSON. Film posters come from TMDB for [The Dark Knight](https://image.tmdb.org/t/p/w342/qJ2tW6WMUDux911r6m7haRef0WH.jpg), [Interstellar](https://image.tmdb.org/t/p/w342/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg), [Inception](https://image.tmdb.org/t/p/w342/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg) and [Tenet](https://image.tmdb.org/t/p/w342/k68nPLbIST6NP96JmTxmZijEvCA.jpg). Anime covers come from MyAnimeList for [Frieren](https://cdn.myanimelist.net/images/anime/1015/138006.jpg), [Demon Slayer](https://cdn.myanimelist.net/images/anime/1286/99889.jpg) and [Attack on Titan](https://cdn.myanimelist.net/images/anime/10/47347.jpg). [Apple TV](https://tv.apple.com/us/show/dark-matter/umc.cmc.4luj45vtqpmjsvb6sc2675oeg) supplies the Dark Matter artwork.
