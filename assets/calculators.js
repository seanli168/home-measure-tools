const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2
});

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2
});

function toNumber(form, name, fallback = 0) {
  const field = form.elements.namedItem(name);
  const value = Number(field?.value);
  return Number.isFinite(value) ? value : fallback;
}

function formatNumber(value) {
  return numberFormatter.format(value);
}

function formatCurrency(value) {
  return currencyFormatter.format(value);
}

function showResult(form, html) {
  const result = form.querySelector("[data-result]");
  if (result) {
    result.innerHTML = html;
    result.removeAttribute("hidden");
  }
}

function calculatePaint(form) {
  const length = toNumber(form, "length");
  const width = toNumber(form, "width");
  const height = toNumber(form, "height");
  const doors = toNumber(form, "doors");
  const windows = toNumber(form, "windows");
  const coats = toNumber(form, "coats", 1);
  const coverage = toNumber(form, "coverage", 350);
  const price = toNumber(form, "price", 0);

  const wallArea = 2 * (length + width) * height;
  const openings = doors * 21 + windows * 15;
  const paintableArea = Math.max(wallArea - openings, 0);
  const totalArea = paintableArea * coats;
  const gallons = coverage > 0 ? totalArea / coverage : 0;
  const recommendedGallons = Math.ceil(gallons * 1.1);
  const cost = recommendedGallons * price;

  showResult(form, `
    <h3>Paint estimate</h3>
    <div class="result-list">
      <div><span>Paintable wall area</span><strong>${formatNumber(paintableArea)} sq ft</strong></div>
      <div><span>Total coated area</span><strong>${formatNumber(totalArea)} sq ft</strong></div>
      <div><span>Recommended paint</span><strong>${formatNumber(recommendedGallons)} gallons</strong></div>
      <div><span>Estimated paint cost</span><strong>${formatCurrency(cost)}</strong></div>
    </div>
  `);
}

function calculateTile(form) {
  const area = toNumber(form, "area");
  const tileLength = toNumber(form, "tileLength");
  const tileWidth = toNumber(form, "tileWidth");
  const waste = toNumber(form, "waste", 10);
  const price = toNumber(form, "price", 0);

  const tileArea = tileLength * tileWidth / 144;
  const tiles = tileArea > 0 ? area / tileArea : 0;
  const tilesWithWaste = Math.ceil(tiles * (1 + waste / 100));
  const finalArea = area * (1 + waste / 100);
  const cost = finalArea * price;

  showResult(form, `
    <h3>Tile estimate</h3>
    <div class="result-list">
      <div><span>Tile size area</span><strong>${formatNumber(tileArea)} sq ft</strong></div>
      <div><span>Tiles before waste</span><strong>${formatNumber(Math.ceil(tiles))}</strong></div>
      <div><span>Recommended tiles</span><strong>${formatNumber(tilesWithWaste)}</strong></div>
      <div><span>Estimated tile cost</span><strong>${formatCurrency(cost)}</strong></div>
    </div>
  `);
}

function calculateConcrete(form) {
  const length = toNumber(form, "length");
  const width = toNumber(form, "width");
  const thickness = toNumber(form, "thickness");
  const waste = toNumber(form, "waste", 5);
  const price = toNumber(form, "price", 0);

  const cubicFeet = length * width * (thickness / 12);
  const cubicYards = cubicFeet / 27;
  const yardsWithWaste = cubicYards * (1 + waste / 100);
  const recommendedYards = Math.ceil(yardsWithWaste * 100) / 100;
  const cost = recommendedYards * price;

  showResult(form, `
    <h3>Concrete estimate</h3>
    <div class="result-list">
      <div><span>Volume</span><strong>${formatNumber(cubicFeet)} cu ft</strong></div>
      <div><span>Concrete before waste</span><strong>${formatNumber(cubicYards)} cu yd</strong></div>
      <div><span>Recommended order</span><strong>${formatNumber(recommendedYards)} cu yd</strong></div>
      <div><span>Estimated concrete cost</span><strong>${formatCurrency(cost)}</strong></div>
    </div>
  `);
}

const calculators = {
  paint: calculatePaint,
  tile: calculateTile,
  concrete: calculateConcrete
};

document.addEventListener("submit", (event) => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) {
    return;
  }

  const calculator = form.dataset.calculator;
  if (!calculator || !calculators[calculator]) {
    return;
  }

  event.preventDefault();
  calculators[calculator](form);
});
