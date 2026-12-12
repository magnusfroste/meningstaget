# Meningståget – bygg engelska meningar

Meningståget – bygg engelska meningar is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://meningstaget.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/meningstaget

> Bygg en engelsk mening av ordvagnar: en svensk mening står överst och barnet trycker de engelska orden i rätt ordning, så ordföljden syns fysiskt på tåget. Nivå 1 påståenden, nivå 2 frågor med do och negationer, nivå 3 plats- och tidsuttryck. Fel ord skakar och förklaras vänligt – nytt försök utan straff, puls på rätt ord efter två fel. En stjärna per mening utan fel, 15 per omgång.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Bygg en engelsk mening av ordvagnar: en svensk mening står överst och barnet trycker de engelska orden i rätt ordning, så ordföljden syns fysiskt på tåget. Nivå 1 påståenden, nivå 2 frågor med do och negationer, nivå 3 plats- och tidsuttryck. Fel ord skakar och förklaras vänligt – nytt försök utan straff, puls på rätt ord efter två fel. En stjärna per mening utan fel, 15 per omgång.

![Meningståget – bygg engelska meningar](public/kort.png)

**Spela:** https://meningstaget.skolappar.org · **På Skolappar:** [skolappar.org/app/meningstaget](https://www.skolappar.org/app/meningstaget) · öppen källkod (MIT)

## Om appen

Meningståget är ett engelskt byggspel för åk 4–6. Barnet ser en svensk mening ("Hon bor i Stockholm.") och en låda med de engelska orden blandade. Orden ska tryckas i den ordning de står i meningen; varje ord blir en vagn på tåget, så ordföljden syns fysiskt.

Tre nivåer med fem meningar var: nivå 1 påståenden i presens, nivå 2 frågor med do och negationer, nivå 3 plats- och tidsuttryck (on Mondays, in bed, by bus, at seven) samt futurum med will.

Återkoppling: rätt ord ger en vagn och en klang; fel ord skakar och en kort svensk rad säger vad som händer ("Nästan. Prova ett annat ord."). Efter två fel pulserar rätt ord, och efter en hel mening läses en förklaring upp som repeterar meningen och regeln – till exempel att verbet får -s efter he, she, it. Ingen förlust, ingen nedräkning: barnet kan alltid försöka igen.

En stjärna per mening som klarats utan fel, 15 stjärnor per omgång, och en slutskärm där Kotten firar. All text och alla repliker finns som mp3 (röst omni) – appen fungerar också helt tyst. Inga konton, ingen reklam, inga länkar ut.

Kursplan: engelska åk 4–6, EN.4-6.3.4 och EN.4-6.2.8 – språkliga företeelser, ord, grammatiska strukturer och stavning i elevernas egen produktion.

## Läroplanen

Meningståget följer Lgr22 och tränar det här centrala innehållet:

- **Engelska, åk 4–6 – Lyssna och läsa – reception:** Språkliga företeelser, däribland uttal, ord och fasta språkliga uttryck, grammatiska strukturer samt stavning, i det språk eleverna möter. (EN.4-6.2.8)
- **Engelska, åk 4–6 – Tala, skriva och samtala – produktion och interaktion:** Språkliga företeelser, däribland uttal, ord, artighetsfraser, tilltalsord och andra fasta språkliga uttryck, samt grammatiska strukturer och stavning i elevernas egen produktion och interaktion. (EN.4-6.3.4)

## Om Skolappar

Meningståget är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Meningståget körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
