// The drawings for the topics that AB and BC share. The files stay in ap-calculus-ab.
import { assets as shared } from "../ap-calculus-ab/assets.js";

const fromAB = (path) => path.replace("./assets/", "../ap-calculus-ab/assets/");

export const assets = shared.map((asset) => ({
  ...asset,
  id: asset.id.replace("calcab", "calcbc"),
  file: fromAB(asset.file),
  variants: asset.variants.map((variant) => ({ ...variant, file: fromAB(variant.file) })),
}));
