# BotArena

![make.fun bounty](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b.svg)
![rank](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/lkricardo/botarena/rank.svg)
![reward](https://make.fun/badge/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b/lkricardo/botarena/reward.svg)

Bounty: [Build BotArena on make.fun](https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b)

https://make.fun/bounty/u-freigeist-build-botarena-a-replayable-duel-arena-99ce2e6b

A complete, playable browser app where autonomous bot strategies compete in
replayable sealed-bid delivery duels. Static files only, no network requests,
no build step.

## Open the app

Open `game/index.html` in desktop Chrome (double-click works; it runs from
its own files offline).

## The discipline: sealed-bid delivery orders

- A duel has exactly 30 delivery orders; each needs 1–5 capacity units and
  pays at most 8–28 points (price ceiling).
- Each bot starts with 24 capacity units. Cost is 3 points per capacity unit.
- On every order both bots see the order size, the price ceiling and their own
  remaining capacity, then submit one hidden integer bid or pass.
- A bid is valid only if `cost < bid ≤ ceiling` and capacity suffices.
- The lowest valid bid wins (ties go to the first seat); the winner spends the
  capacity and earns `bid − cost`.
- Every order sequence is played twice with seats swapped; higher total wins.

## Screens

1. **Arena / live duel** — pick bot A, bot B and a seed; play, pause, step
   forward/back order by order with bids, winner, capacity and score visible.
2. **Replay** — load any finished duel from its seed, step through every
   order, see why each order was won or lost. Seed and duel-log hash shown.
3. **Leaderboard** — round-robin of all built-in bots (each pair, both seat
   orders, seeds 1–5) with W/D/L, league points (3/1) and average score.
4. **Version comparison** — run version X and Y against the same three
   opponents on the same seeds; totals, difference, and the list of orders
   where the result changed.
5. **Developer page** — bot interface, JSON export/import of a full duel log.

## Built-in bots (deterministic)

- **Sprint** — bids just above cost to win volume.
- **Marge** — bids for margin.
- **Taktik** — adapts margin to remaining capacity vs orders left.
- **Taktik v2** — late-game and score-aware variant (for version comparison).
- **Zufall-fix** — seeded pseudo-random bids.

## Bot interface / add a bot

A bot is a JavaScript function receiving the visible state and returning an
integer bid or `null` to pass:

```js
function myBot(state) {
  // state: { size, ceiling, capacityLeft, ordersLeft,
  //          myScore, oppScore, orderIndex, rng }
  const cost = 3 * state.size;
  if (state.capacityLeft < state.size) return null;
  return Math.min(state.ceiling, cost + 2);
}
```

Add it to the `BOTS` object in `game/index.html`; it then appears in every
selector, the leaderboard and version comparison automatically.

## Determinism

Same seed + same two bots ⇒ identical duel log (mulberry32 PRNG, no
`Math.random`, no dates). The replay screen shows the seed and a short hash
of the duel log.

## License

MIT — see `LICENSE`.
