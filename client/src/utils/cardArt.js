// Draws the artwork for each card (frame, texture, optional photo) onto a canvas.
// HoloCard receives this as its `image`, so the real foil/glare shader runs on top of it.
const W = 630;
const H = 880;

const loadImage = src =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

const SNIPPETS = [
  "const app = express();",
  "app.use(cors());",
  "app.get('/api/users', auth, getUsers);",
  "mongoose.connect(MONGO_URI);",
  "export default function App() {",
  "useEffect(() => { load(); }, []);",
  "const [user, setUser] = useState(null);",
  'git commit -m "ship it"',
  "npm run build",
  '<div className="card" />',
  "await Project.find({ owner });",
  "res.status(200).json({ ok: true });",
  "SELECT * FROM products;",
  "while (left < right) { mid++; }",
  "class Stack { push(x) {} }",
  "import React from 'react';",
  "router.post('/login', login);",
  "db.collection('docs').aggregate([]);",
  "return <Dashboard data={data} />;",
  "try { await save(); } catch (e) {}"
];

// Faint monospace code lines painted behind everything; the foil shimmers over them.
function drawCode(ctx, seed) {
  ctx.save();
  ctx.font = '500 21px "JetBrains Mono", "Fira Code", Consolas, monospace';
  ctx.textBaseline = 'alphabetic';
  let n = Number(seed) * 7;
  const next = () => {
    n = (n * 9301 + 49297) % 233280;
    return n / 233280;
  };
  for (let y = 54, i = 0; y < H - 30; y += 31, i++) {
    const text = SNIPPETS[Math.floor(next() * SNIPPETS.length)];
    const indent = Math.floor(next() * 3) * 26;
    ctx.fillStyle = i % 5 === 2 ? 'rgba(217,201,163,0.2)' : 'rgba(226,230,236,0.15)';
    ctx.fillText(text, 40 + indent, y);
  }
  ctx.restore();
}

export async function createCardArt({ photo, numeral }) {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const base = ctx.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, '#1b1b1b');
  base.addColorStop(0.5, '#0c0c0c');
  base.addColorStop(1, '#181715');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);

  drawCode(ctx, numeral);

  const silver = ctx.createLinearGradient(0, 0, W, H);
  silver.addColorStop(0, '#f1f2f4');
  silver.addColorStop(0.5, '#8d9097');
  silver.addColorStop(1, '#e6d9b8');
  ctx.strokeStyle = silver;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(14, 14, W - 28, H - 28, 22);
  ctx.stroke();

  if (photo) {
    const img = await loadImage(photo);
    const x = 36;
    const y = 36;
    const w = W - 72;
    const h = 440;
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 16);
    ctx.clip();
    const s = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dw = img.naturalWidth * s;
    const dh = img.naturalHeight * s;
    ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) * 0.25, dw, dh);
    const fade = ctx.createLinearGradient(0, y + h * 0.6, 0, y + h);
    fade.addColorStop(0, 'rgba(12,12,12,0)');
    fade.addColorStop(1, 'rgba(12,12,12,0.85)');
    ctx.fillStyle = fade;
    ctx.fillRect(x, y, w, h);
    ctx.restore();
    ctx.strokeStyle = 'rgba(226,230,236,0.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 16);
    ctx.stroke();
  } else {
    ctx.strokeStyle = 'rgba(226,230,236,0.22)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(36, 36, W - 72, H - 72, 16);
    ctx.stroke();
    ctx.fillStyle = 'rgba(226,230,236,0.07)';
    ctx.font = '700 230px Inter, system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(numeral, W - 56, H - 60);
  }

  return canvas.toDataURL('image/png');
}
