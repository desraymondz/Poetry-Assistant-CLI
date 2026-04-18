# Poetry Assistant CLI

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)  
![Grade](https://img.shields.io/badge/Grade-81%2F100-brightgreen)

A command-line **poetry / rhyme assistant** for **CM1035: Algorithms and Data Structures 1** midterm coursework. The program reads a word from the terminal, searches dictionary data, and reports candidate rhymes using two complementary approaches, then optionally merges the results.

[![Poetry Assistant CLI — demo](https://img.youtube.com/vi/oa06VpJhAM8/0.jpg)](https://youtu.be/oa06VpJhAM8)

**Watch the demo:** [https://youtu.be/oa06VpJhAM8](https://youtu.be/oa06VpJhAM8)

## What it does

The tool implements algorithms to **parse dictionary-style inputs** and **find rhymes** for a user-supplied word:

1. **Suffix matching** — Uses a plain-text word list (`wordlist.txt`). The input word is tokenised into characters and processed with **custom stack** and **queue** structures to derive a spelling-based suffix (handling vowel- and consonant-final patterns). The program scans the word list and compares suffixes to collect orthographic rhyme candidates.

2. **Phonetics matching** — Uses the **CMU Pronouncing Dictionary** (`cmudict-0.7b.txt`). Words and ARPAbet-style phoneme sequences are tokenised from the file. After a **linear search** locates the input word’s entry, another pass compares the **last three phonemes** from the end of each pronunciation against the input’s, gathering phonetic rhyme candidates (excluding the input itself and duplicates).

3. **Combined output** — When both matchers return results, a **merge** step interleaves the two sorted name lists into one sorted array for a single “both algorithms” view.

For a fuller explanation of the design and complexity (including how suffix extraction and dictionary parsing are intended to work), see the accompanying write-up **`ads1-midterm-report.pdf`** if you keep it alongside this repository.

## Requirements

- [Node.js](https://nodejs.org/) (uses built-in `readline` and `fs`; no `package.json` is required)

## Data files

Place these in the **project root** (same folder as the script):

| File | Purpose |
|------|---------|
| `wordlist.txt` | Whitespace-separated words for suffix-based matching |
| `cmudict-0.7b.txt` | CMUdict-format pronunciations for phonetic matching |

The code skips CMUdict header lines until the standard first entry marker line beginning with `?QUESTION-MARK`.

## How to run

```bash
node poetry_assitant.js
```

When prompted, enter a word. The program prints results from the suffix matcher, the phonetics matcher, and (if both succeed) the merged list.

## Project layout

| Path | Description |
|------|-------------|
| `poetry_assitant.js` | CLI entrypoint, stack/queue helpers, tokenisers, matchers, and merge |

## 📄 License

This project is part of a **CM1035 (Algorithms and Data Structures 1)** coursework submission and is intended for **educational purposes** only.
