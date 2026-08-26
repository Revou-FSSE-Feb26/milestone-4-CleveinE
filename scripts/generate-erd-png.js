const fs = require('fs');
const path = require('path');

async function main() {
  const { Resvg } = require('@resvg/resvg-js');
  const svg = fs.readFileSync(path.join(__dirname, '../docs/erd.svg'));
  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: 1100 },
  });
  const pngData = resvg.render();
  fs.writeFileSync(path.join(__dirname, '../docs/erd.png'), pngData.asPng());
  console.log('Generated docs/erd.png');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
