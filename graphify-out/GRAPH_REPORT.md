# Graph Report - DevamshRai  (2026-08-27)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 31 nodes · 26 edges · 8 communities (3 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8eefbc02`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- dependencies
- Page
- scripts
- package.json
- route.js
- layout.js
- CLAUDE.md
- next.config.js

## God Nodes (most connected - your core abstractions)
1. `scripts` - 5 edges
2. `Page()` - 4 edges
3. `escapeHtml()` - 2 edges
4. `next` - 2 edges
5. `react` - 2 edges
6. `react-dom` - 2 edges
7. `next` - 1 edges
8. `react` - 1 edges
9. `react-dom` - 1 edges
10. `build` - 1 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (8 total, 5 thin omitted)

### Community 0 - "dependencies"
Cohesion: 0.29
Nodes (7): dependencies, next, react, react-dom, next, react, react-dom

### Community 2 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 3 - "package.json"
Cohesion: 0.50
Nodes (3): name, private, version

## Knowledge Gaps
- **14 isolated node(s):** `next`, `react`, `react-dom`, `build`, `dev` (+9 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `dependencies` to `package.json`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Why does `scripts` connect `scripts` to `package.json`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **What connects `next`, `react`, `react-dom` to the rest of the system?**
  _14 weakly-connected nodes found - possible documentation gaps or missing edges._