// Recortes quadrados das fotos para os "pratos" redondos do cardápio (assets/generated/pratos).
// A comida fica no centro do quadrado: o círculo do prato cobre a foto em qualquer ângulo, então ela
// pode girar com a rolagem sem aparecer canto. Rodar: node scripts/make-plates.mjs
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const out = 'assets/generated/pratos';
mkdirSync(out, { recursive: true });

// [arquivo em assets/raw, esquerda, topo, lado do quadrado] em pixels da foto original.
const crops = {
  costela: ['costela.jpg', 40, 380, 1450],
  mesa: ['imagem-background.jpg', 122, 0, 836],
  salada: ['salada-marroquina.jpg', 0, 0, 1080],
  nhoque: ['nhoque.jpg', 60, 520, 1400],
  pudim: ['pudim.jpg', 40, 330, 616],
  kibe: ['kibe-e-empadao.jpg', 90, 440, 900],
};

for (const [name, [file, left, top, size]] of Object.entries(crops)) {
  const info = await sharp(`assets/raw/${file}`)
    .extract({ left, top, width: size, height: size })
    .resize(Math.min(size, 900))
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(`${out}/${name}.jpg`);
  console.log(name, `${info.width}px`, `${Math.round(info.size / 1024)} KB`);
}
