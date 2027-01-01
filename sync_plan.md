# Plan: sync the 6502 and Game Boy courses to the Z80 course

**Status: completed.** The lesson and challenge lists of both trainers have been synced. This plan is kept as a record of what was agreed, so the sections below are written as they were before the work started.

The Z80 trainer is the source of truth.

## Agreed

- The core course follows the Z80 topics, order, task style and writing rules.
- Platform essentials stay (Game Boy hardware lessons, 6502 zero page and indirect Y).
- Challenges are synced too.
- Each project gets the writing rules in `CLAUDE.md` and a `style.test.js`.
- Work goes one module at a time, pausing for review.

## Lesson mapping

"Keep" still means a rewrite to the Z80 style, with the same kind of task.
"New" means the trainer has no such lesson yet. "-" means no lesson.

| # | Z80 | 6502 | Game Boy |
| --- | --- | --- | --- |
| | **Values and variables** | | |
| 1 | registers-and-ld | registers-and-lda | registers-and-ld (absorbs bits-and-bytes) |
| 2 | copying-registers | copying-registers (`TAX`, `TAY`) | copying-registers |
| 3 | number-forms | New | number-forms |
| 4 | memory | memory-sta (absorbs data-labels) | memory |
| - | (essential) | zero-page | - |
| 5 | constants | New | constants |
| 6 | sixteen-bit | sixteen-bit, rewritten as low and high bytes | sixteen-bit |
| 7 | words | New (`.word`) | words |
| | **Changing values** | | |
| 8 | adding | adding (`CLC`, `ADC`) | adding |
| 9 | subtracting | subtracting (`SEC`, `SBC`) | subtracting |
| 10 | inc-dec | inc-dec (absorbs inc-dec-memory) | inc-dec |
| 11 | doubling-halving | shifts (`ASL`, `LSR` only) | doubling-halving |
| 12 | masks | bit-logic, split: keeping bits | masks |
| 13 | setting-flipping-bits | bit-logic, split: setting and flipping | bit-twiddle |
| | **Seeing results** | | |
| 14 | print-char | print-char (absorbs building-output) | print-char (absorbs newlines) |
| 15 | print-number | print-number | print-digit |
| 16 | print-string | New (`JSR $AB1E`) | - (no ROM routine) |
| | **Conditional logic** | | |
| 17 | jumps | New | jumps |
| 18 | if-equal | compare-branch | if-equal |
| 19 | if-else | unsigned-compare | if-else |
| 20 | ranges | New | ranges |
| 21 | testing-bits | New (`AND` with a mask) | testing-bits |
| | **Loops** | | |
| 22 | loop-counter | count-up | loop-counter |
| 23 | djnz | loop-counter (`DEX`, `BNE`) | dec-jr |
| 24 | while-loops | New | while-loops |
| 25 | accumulate | New | accumulate |
| 26 | nested-loops | nested-loops | nested-loops |
| | **Subroutines** | | |
| 27 | subroutine | subroutine | subroutine |
| 28 | parameters | New | parameters |
| 29 | stack | stack | stack |
| 30 | preserving | New | preserving |
| - | (essential) | - | print-decimal |
| | **Data structures** | | |
| 31 | pointers | indirect-y | pointers |
| 32 | arrays | indexing | arrays |
| 33 | array-loop | array-sum | array-loop |
| 34 | array-terminator | New | array-terminator |
| 35 | strings | strings | strings |
| 36 | search | New | search |
| 37 | max-min | New | New |
| 38 | no-duplicates (adding to a list) | New | New |
| 39 | block-copy | New (loop) | block-copy (loop) |
| 40 | records | records | records |
| 41 | index-registers | New (field offset in Y) | field-addresses |
| 42 | ix-stepping | New | record-lists |
| 43 | lookup-tables | New | lookup-tables |
| 44 | jump-tables | New | jump-tables, New |
| 45 | linked-queue (walking) | linked-queue | linked-queue |
| | **Hardware** | - | All 16 stay, at the end |

## Removed

| Trainer | Lessons |
| --- | --- |
| 6502 | sign-branch, signed-overflow, signed-compare, flag-rules, shift-multiply, inline-data, bcd, guard-loops, carry-bug, branch-range |
| Game Boy | wraparound, swap-nibbles, carry, sixteen-bit-sub, bcd, sum-32, signed-compare, flag-rules, shift-multiply, inline-data, guard-loops, carry-errors, debugging |

If a Game Boy hardware lesson needs something from a removed lesson, it will be explained inside that hardware lesson.

## Challenges

The aim is the Z80 set of 19 on both, adapted to each CPU.

| Trainer | Add | Remove |
| --- | --- | --- |
| 6502 | sum-array, largest-in-array, swap-registers, reverse-string, big-multiply, record-total, direction-table, fizzbuzz | absolute-value, popcount, big-sum, xor-checksum, digit-value, divide-16, add-unique, bcd-add, bug-days |
| Game Boy | direction-table | absolute-value, popcount, string-compare, bubble-sort, bcd-total, insert-gap, xor-checksum, digit-value, divide-16, add-unique, bcd-add, bug-days |

The Game Boy also keeps its four hardware challenges: screen-centre, move-sprite, checkerboard and half-second.

## Order of work

1. 6502: writing rules and style test, then each module in the order above, then challenges.
2. Game Boy: the same, then a pass over the hardware lessons for the writing rules.

Each module ends with the unit tests, lint and browser tests. Removed lesson ids lose their completion ticks.

## Printing text (lesson 16)

- **6502:** add the C64 BASIC ROM routine `$AB1E` to the emulator, then teach it. The address goes in A (low byte) and Y (high byte). The text ends at a 0 byte.
- It changes A, X and Y. A quote character also ends the text, and the text can be at most 255 characters. The stand-in must behave the same way, and the lesson must say so.
- **Game Boy:** no lesson, as there is no ROM routine. The strings lesson prints text with a loop.
