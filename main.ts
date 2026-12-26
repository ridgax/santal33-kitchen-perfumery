// Kitchen Perfumery: The Inspired-by Santal 33 Formula
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised after the draft ran over the 1000-char gate: same 10.00g
// concentrate (top 0.55 + heart 1.65 + base 7.80), tighter wording,
// sandalwood-led base so the creamy woods carry the spice and violet.
const ENTRY = `Santal 33-Inspired Formula (10.00g concentrate)
Top: cardamom oil 0.25g; violet leaf absolute (10% dil.) 0.20g; pink pepper oil 0.10g.
Heart: alpha-isomethyl ionone (iris-violet) 0.90g; orris butter (10% dil.) 0.40g; cypriol oil (smoky papyrus) 0.35g.
Base: sandalwood oil 2.80g; Javanol 0.70g; Ebanol 0.50g; Atlas cedarwood 0.90g; ambroxan 0.80g; Iso E Super 1.00g; ethylene brassylate musk 0.80g; leather accord (10% dil.) 0.30g.
Dilution: stir 10.00g concentrate into 40.00g perfumer's alcohol = 50.00g at 20% extrait.
Method: weigh base, heart, then top into clean glass (0.01g scale); stir 2 minutes, cap, rest 48 hours. Add alcohol, shake gently, macerate 3-4 weeks cool and dark, shaking daily week one. Filter if cloudy; bottle dark. Creamy sandalwood leads, dry cedar-papyrus, soft leather behind.
Safety: patch-test inside the elbow, wait 24 hours, stop if red or itchy. Follow suppliers' IFRA guidance; keep from eyes, broken skin, children, flames; spray lightly.`;

if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry outside gate: ${ENTRY.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`entry.txt written (${ENTRY.length} chars)`);
