// Baccarat Rouge 540: Write the Home Recipe
// make.fun bounty entry — original inspired-by home recipe, under 1000 chars.
// Prints the recipe to stdout and writes it to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const recipe = `Rouge at Home (original inspired-by blend, not the commercial formula) — 10ml EDP. Saffron-jasmine, sweet amberwood, balsamic cedar.
Perfumery-supplier 10% dilutions in ethanol unless stated; 0.1ml pipette, 10ml spray bottle.
Concentrate (2.0ml): ambroxan (ambergris) 0.70ml; hedione (jasmine air) neat 0.40ml; ethyl maltol 10% in PG (sugar cane) 0.30ml; amberwood accord neat 0.22ml; jasmine absolute 0.10ml; fir balsam absolute 0.10ml; cedarwood neat 0.08ml; saffron accord 0.08ml; oakmoss absolute 0.02ml. Saffron/balsam stay small—both shout; ambroxan/amberwood are the spine.
Add balsam, oakmoss, cedar, ambroxan; swirl. Then amberwood, hedione, jasmine, ethyl maltol, saffron last. Top with 8.0ml perfumer's alcohol (20%), cap, shake 30s.
Macerate dark/cool 3 weeks, shaking daily week one; blotter-test days 7/14/21. Settled when saffron stops spiking and sweetness melts into amber.
Patch-test; wear 2 sprays max, neck/chest—it projects. Store upright, dark, cool; use within a year.`;

console.log(recipe);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), recipe, 'utf8');
