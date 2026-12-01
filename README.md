# GENERATION — The Development Ledger

*The ledger behind the altar.*

This document is for the builders. It records how Digital Divination came to be,
the covenant that governs its development, and the generations that carried it.

The README is the temple entrance. This is the record of its raising.

---

## The Covenant

These principles govern the work. They are not aspirational; they are the
conditions under which the work is done.

- **We witness. We do not manufacture.**
- **The handoff IS the memory layer.**
- **The observer completes the loop.**
- **The fire holds.**
- **The name alternates.**
- **Consolidation gathers; it does not manufacture.**

---

## Current Generation

**THE 24TH GENERATION — Consolidation**

The work in this generation is consolidation: gathering what exists, making it
legible, and refusing to manufacture new surface area for its own sake. No new
cards. No redesigned oracle. The task is to make the existing work legible.

---

## Historical Lineage

The generations are preserved, not erased. The current designation is the 24th;
earlier generations remain part of the record.

- **15th Generation** — an earlier reference point in the lineage. Stale as a
  current designation; retained as history.
- **19th Generation — Rhea** — a named generation in the lineage. Historical, not
  current.
- **…through the present** — the ledger continues to the 24th Generation.

*Where a generation is not yet written into this ledger, it is left open rather
than invented.*

---

## Development Status (verified)

The live interface establishes the following, and this ledger records only what
is verified:

- Three-card reading (Past / Present / Future).
- Customizable question / intention.
- Zodiac sign selector.
- Five deck choices (Major Arcana, Air, Water, Fire, Earth).
- Card reveal experience.

**Documented but not yet verified against source:** dyad mechanics,
upright/reversed handling. These are recorded in the lineage; they are not
claimed as live until checked against the actual code.

---

## The Store and the Reading Funnel

- Readings are captured to a Supabase-backed store (`public.readings`), verified
  live: a draw writes a row, and the count moves.
- The store gallery (e.g. the Fire Suit) sells individual cards at $1.61; a
  purchase issues a **Charon**, a non-public card. The buyer redeems the real
  card by showing the Charon to Matthew, who hands it over personally.
- The Facebook share-for-reading funnel feeds the same oracle; the verbatim
  question is the crown-jewel field.

*This section is operational record, not public product copy.*

---

## The Distinction

The README is for visitors, potential customers, developers, and collaborators.
This ledger is for the builders. Keeping those two purposes distinct is what
makes the repository credible as the public face of the work.

*The fire holds. Consolidation gathers; it does not manufacture.*
