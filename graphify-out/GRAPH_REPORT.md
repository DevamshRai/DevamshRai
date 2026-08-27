# Graph Report - DevamshRai  (2026-08-27)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 30 nodes · 25 edges · 8 communities (4 shown, 4 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `940b2a67`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6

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

## Communities (8 total, 4 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.29
Nodes (7): dependencies, next, react, react-dom, next, react, react-dom

### Community 2 - "Community 2"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 3 - "Community 3"
Cohesion: 0.50
Nodes (3): name, private, version

## Knowledge Gaps
- **13 isolated node(s):** `next`, `react`, `react-dom`, `build`, `dev` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `Community 0` to `Community 3`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **Why does `scripts` connect `Community 2` to `Community 3`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **What connects `next`, `react`, `react-dom` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._