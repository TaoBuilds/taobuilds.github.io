---
layout: post
lang: en
permalink: /en/2026/03/21/taobuilds-site-map/
translation: /2026/03/21/taobuilds-site-map/
title: "The TaoBuilds Nine-Site Map: Facility Energy, Engineering Tools and Small Experiments in One Place"
date: 2026-03-21 10:00:00
categories: [Projects]
tags: [TaoBuilds, site map, engineering tools, facility energy]
description: "TaoBuilds is one main blog plus eight sub-sites: Chinese facility energy notes, an English facility journal, engineering calculators, a unit converter, physics and AI labs, mini games, and a growth tracking tool. Here is the complete map."
author: Longhaier
---

# The TaoBuilds Nine-Site Map

This blog started as a place for reading notes and personal essays. Over time it grew into nine separate sites: facility energy articles, engineering calculators, unit converters, and small experiments you can run right in the browser. Rather than leaving them scattered across bookmarks, here is a proper map.

## Nine sites at a glance

| Site | Address | Category | What it offers |
|------|---------|----------|----------------|
| TaoBuilds blog | [taobuilds.cc](https://taobuilds.cc/) | Blog | Project index, articles, and site navigation |
| FactoryEnergy | [energy.taobuilds.cc](https://energy.taobuilds.cc/) | Engineering cases | Chinese articles on cleanroom HVAC, compressed air, cooling water, and PCW |
| Smart Facility | [facility.taobuilds.cc](https://facility.taobuilds.cc/) | Facility journal | English articles on facility and industrial energy efficiency |
| ProEngineerCalc | [calc.taobuilds.cc](https://calc.taobuilds.cc/) | Engineering calculators | 22 calculators across HVAC, electrical, fluid, and structural engineering |
| TaoBuilds Tools | [tools.taobuilds.cc](https://tools.taobuilds.cc/) | Utilities | 15 categories of engineering unit conversion with result copying |
| Physics Lab | [physics.taobuilds.cc](https://physics.taobuilds.cc/) | Interactive experiments | Pendulum period and spring oscillator experiments |
| AI Lab | [lab.taobuilds.cc](https://lab.taobuilds.cc/) | Interactive experiments | Train a small neural network classifier in the browser |
| Mini Games | [games.taobuilds.cc](https://games.taobuilds.cc/) | Family and play | Memory pairs, Lights Out, and 2048 |
| Sprout | [growth.taobuilds.cc](https://growth.taobuilds.cc/) | Family and growth | Growth charts and age guides from birth to 18 |

## Three groups, each with a clear job

### Facility engineering and energy content

**FactoryEnergy** and **Smart Facility** are a Chinese-English pair of sister sites documenting real experience with utility systems in semiconductor packaging plants and precision manufacturing: cleanroom HVAC, compressed air stations, cooling water, chilled water, process cooling water, transformers, and equipment maintenance. Recent additions include:

- Cooling tower makeup and blowdown calculations using cycles of concentration;
- Diagnosing and fixing chilled water low delta-T syndrome;
- A PCW optimization route from raising supply temperature to free cooling;
- Compressor waste heat recovery, chiller optimization, and solar PV payback estimates.

### Engineering calculators and utilities

**ProEngineerCalc** turns common preliminary engineering estimates into online calculators. Each tool lists its inputs, results, and calculation basis, and supports Chinese and English. Recent additions focused on facility operations include:

- **Cooling tower makeup water calculator**: estimates evaporation, drift, blowdown, and total makeup from circulation flow, cooling range, cycles of concentration, and drift rate;
- **Air compressor specific power and energy cost calculator**: computes specific power, energy per unit of air, and annual electricity cost from operating power, delivered flow, operating hours, and tariff.

**TaoBuilds Tools** is a pure front-end unit converter covering 15 categories — length, mass, temperature, pressure, flow, energy, power, force, angle, frequency, data size, and more — with quick category chips and one-click result copying.

### Interactive labs and family tools

**Physics Lab** animates pendulums and spring oscillators, letting you change length, mass, stiffness, and damping while watching period and energy move in real time. **AI Lab** trains a small neural network in the browser with XOR, rings, and spiral datasets, tunable learning rate and hidden unit count, and a live loss curve.

**Mini Games** is a small arcade for kids and adults alike: memory pairs at multiple difficulties, a 5×5 Lights Out challenge, and 2048, playable with arrow keys, touch swipe, or on-screen buttons. **Sprout** tracks growth curves and age guides from 0 to 18; all data stays in the local browser and supports CSV export plus JSON backup and restore.

## How the sites are built

- The main blog is a Jekyll static site hosted on GitHub Pages;
- FactoryEnergy and Smart Facility are generated with Hexo and deployed on Vercel;
- ProEngineerCalc is a Next.js and TypeScript application, also on Vercel;
- The remaining small sites are single-file static pages with no build step and inline multilingual dictionaries.

This setup lets each site be updated independently while linking back to the main blog: read articles on the journal, run numbers in the calculators, or try experiments and games when you want to explore.

## What's next

I will keep turning problems from the plant floor into articles and adding validation cases and calculation basis to the calculators. If you work in facility management, utilities, or equipment engineering, feel free to start from any link above. If you spot an error or have a topic you would like covered, you can reach me through GitHub.

I hope this map helps you find what you need a little faster.
