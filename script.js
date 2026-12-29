const STORAGE_KEY = 'kitchen_assistant_v3';

const DEFAULT_INGREDIENTS = [
  { id: 'batata', name: 'Batata', unit: 'g', stock: 5000 },
  { id: 'frango', name: 'Frango', unit: 'g', stock: 2500 },
  { id: 'calabresa', name: 'Calabresa', unit: 'g', stock: 2000 },
  { id: 'bacon', name: 'Bacon', unit: 'g', stock: 1500 },
  { id: 'mussarela', name: 'Mussarela', unit: 'g', stock: 2000 },
  { id: 'cheddar', name: 'Cheddar', unit: 'g', stock: 1500 },
  { id: 'catupiry', name: 'Catupiry', unit: 'g', stock: 1500 },
  { id: 'milho', name: 'Milho', unit: 'g', stock: 1500 },
  { id: 'batata_palha', name: 'Batata Palha', unit: 'g', stock: 1000 },
  { id: 'parmesao', name: 'Parmesão', unit: 'g', stock: 1000 },
  { id: 'molho_tomate', name: 'Molho de Tomate', unit: 'ml', stock: 3000 },
  { id: 'camarao', name: 'Camarão', unit: 'g', stock: 1000 },
  { id: 'carne_moida', name: 'Carne Moída', unit: 'g', stock: 1500 },
  { id: 'cebolinha', name: 'Cebolinha', unit: 'g', stock: 500 },
  { id: 'oregano', name: 'Orégano', unit: 'g', stock: 300 },

  // MASSAS SEPARADAS
  { id: 'massa_talharim', name: 'Massa — Talharim', unit: 'g', stock: 1200 },
  { id: 'massa_fusilli', name: 'Massa — Fusilli', unit: 'g', stock: 1200 },
  { id: 'massa_espaguete', name: 'Massa — Espaguete', unit: 'g', stock: 1200 },
  { id: 'massa_penne', name: 'Massa — Penne', unit: 'g', stock: 1200 }
];

const DEFAULT_DISHES = [
  // BATATAS
  { id: 'batata_camarao', name: 'Batata de Camarão', ingredients: [
    { ingId: 'batata', qty: 300 }, { ingId: 'camarao', qty: 120 }, { ingId: 'catupiry', qty: 80 },
    { ingId: 'mussarela', qty: 60 }, { ingId: 'milho', qty: 40 }, { ingId: 'batata_palha', qty: 30 }, { ingId: 'parmesao', qty: 20 }
  ]},
  { id: 'batata_suprema', name: 'Suprema da Casa', ingredients: [
    { ingId: 'batata', qty: 300 }, { ingId: 'frango', qty: 90 }, { ingId: 'calabresa', qty: 80 },
    { ingId: 'bacon', qty: 80 }, { ingId: 'milho', qty: 40 }, { ingId: 'batata_palha', qty: 30 }, { ingId: 'cheddar', qty: 70 }
  ]},
  { id: 'batata_frango', name: 'Frango Cremoso da Chef', ingredients: [
    { ingId: 'batata', qty: 300 }, { ingId: 'frango', qty: 120 }, { ingId: 'catupiry', qty: 80 },
    { ingId: 'mussarela', qty: 60 }, { ingId: 'milho', qty: 40 }, { ingId: 'batata_palha', qty: 30 }, { ingId: 'parmesao', qty: 20 }
  ]},
  { id: 'batata_calabresa_bacon', name: 'Calabresa & Bacon', ingredients: [
    { ingId: 'batata', qty: 300 }, { ingId: 'calabresa', qty: 90 }, { ingId: 'bacon', qty: 90 },
    { ingId: 'milho', qty: 40 }, { ingId: 'batata_palha', qty: 30 }, { ingId: 'cheddar', qty: 60 }, { ingId: 'parmesao', qty: 20 }
  ]},
  { id: 'batata_calabresa', name: 'Clássica de Calabresa Cremosa', ingredients: [
    { ingId: 'batata', qty: 300 }, { ingId: 'calabresa', qty: 120 }, { ingId: 'catupiry', qty: 80 },
    { ingId: 'mussarela', qty: 60 }, { ingId: 'milho', qty: 40 }, { ingId: 'parmesao', qty: 20 }
  ]},
  { id: 'batata_bacon', name: 'Explosão de Bacon com Cheddar', ingredients: [
    { ingId: 'batata', qty: 300 }, { ingId: 'bacon', qty: 120 }, { ingId: 'mussarela', qty: 60 },
    { ingId: 'milho', qty: 40 }, { ingId: 'batata_palha', qty: 30 }, { ingId: 'cheddar', qty: 80 }
  ]},
  { id: 'batata_frango_bacon', name: 'Frango & Bacon', ingredients: [
    { ingId: 'batata', qty: 300 }, { ingId: 'frango', qty: 90 }, { ingId: 'bacon', qty: 90 },
    { ingId: 'cheddar', qty: 60 }, { ingId: 'mussarela', qty: 60 }, { ingId: 'batata_palha', qty: 30 }, { ingId: 'parmesao', qty: 20 }
  ]},
  { id: 'batata_carne_bacon', name: 'Carne & Bacon Premium', ingredients: [
    { ingId: 'batata', qty: 300 }, { ingId: 'carne_moida', qty: 120 }, { ingId: 'bacon', qty: 90 },
    { ingId: 'cheddar', qty: 60 }, { ingId: 'mussarela', qty: 60 }, { ingId: 'batata_palha', qty: 30 }, { ingId: 'parmesao', qty: 20 }
  ]},

  // MASSAS (com tipo padrão; edite para trocar o tipo de massa)
  { id: 'massa_frango_branco', name: 'Massa — Frango ao Molho Branco (Espaguete)', ingredients: [
    { ingId: 'massa_espaguete', qty: 200 }, { ingId: 'frango', qty: 120 }, { ingId: 'parmesao', qty: 20 }, { ingId: 'cebolinha', qty: 10 }
  ]},
  { id: 'massa_camarao_branco', name: 'Massa — Camarão ao Molho Branco (Penne)', ingredients: [
    { ingId: 'massa_penne', qty: 200 }, { ingId: 'camarao', qty: 120 }, { ingId: 'parmesao', qty: 20 }, { ingId: 'cebolinha', qty: 10 }
  ]},
  { id: 'massa_camarao_alho', name: 'Massa — Camarão ao Alho e Óleo (Fusilli)', ingredients: [
    { ingId: 'massa_fusilli', qty: 200 }, { ingId: 'camarao', qty: 120 }, { ingId: 'parmesao', qty: 20 }, { ingId: 'cebolinha', qty: 10 }
  ]},
  { id: 'massa_camarao_pomodoro', name: 'Massa — Camarão ao Molho Pomodoro (Talharim)', ingredients: [
    { ingId: 'massa_talharim', qty: 200 }, { ingId: 'camarao', qty: 120 }, { ingId: 'molho_tomate', qty: 150 }, { ingId: 'parmesao', qty: 20 }, { ingId: 'cebolinha', qty: 10 }
  ]},
  { id: 'massa_bacon_alho', name: 'Massa — Bacon ao Alho e Óleo (Espaguete)', ingredients: [
    { ingId: 'massa_espaguete', qty: 200 }, { ingId: 'bacon', qty: 100 }, { ingId: 'calabresa', qty: 60 }, { ingId: 'molho_tomate', qty: 120 }, { ingId: 'parmesao', qty: 20 }, { ingId: 'cebolinha', qty: 10 }
  ]},
  { id: 'massa_bacon_calabresa_branco', name: 'Massa — Bacon e Calabresa ao Molho Branco (Penne)', ingredients: [
    { ingId: 'massa_penne', qty: 200 }, { ingId: 'bacon', qty: 90 }, { ingId: 'calabresa', qty: 90 }, { ingId: 'parmesao', qty: 20 }, { ingId: 'cebolinha', qty: 10 }
  ]},
  { id: 'massa_calabresa_pomodoro', name: 'Massa — Calabresa ao Molho Pomodoro (Fusilli)', ingredients: [
    { ingId: 'massa_fusilli', qty: 200 }, { ingId: 'calabresa', qty: 120 }, { ingId: 'molho_tomate', qty: 150 }, { ingId: 'parmesao', qty: 20 }, { ingId: 'oregano', qty: 5 }
  ]},
  { id: 'massa_bolonhesa', name: 'Massa — Bolonhesa (Talharim)', ingredients: [
    { ingId: 'massa_talharim', qty: 200 }, { ingId: 'carne_moida', qty: 140 }, { ingId: 'molho_tomate', qty: 180 }, { ingId: 'parmesao', qty: 20 }, { ingId: 'cebolinha', qty: 10 }
  ]},

  // COMBOS
  { id: 'combo_individual', name: 'Combo Individual (1 Batata + Refri Lata)', ingredients: [
    { ingId: 'batata', qty: 300 }, { ingId: 'frango', qty: 90 }, { ingId: 'catupiry', qty: 60 },
    { ingId: 'mussarela', qty: 50 }, { ingId: 'milho', qty: 30 }, { ingId: 'batata_palha', qty: 25 }, { ingId: 'parmesao', qty: 15 }
  ]},
  { id: 'combo_casal', name: 'Combo Casal (2 Batatas + Refri 1L)', ingredients: [
    { ingId: 'batata', qty: 600 }, { ingId: 'frango', qty: 180 }, { ingId: 'calabresa', qty: 120 },
    { ingId: 'catupiry', qty: 120 }, { ingId: 'mussarela', qty: 100 }, { ingId: 'milho', qty: 60 }, { ingId: 'batata_palha', qty: 50 }, { ingId: 'parmesao', qty: 30 }
  ]},
  { id: 'combo_familia', name: 'Combo Família (3 Batatas + Refri 1L)', ingredients: [
    { ingId: 'batata', qty: 900 }, { ingId: 'frango', qty: 270 }, { ingId: 'calabresa', qty: 180 },
    { ingId: 'catupiry', qty: 180 }, { ingId: 'mussarela', qty: 150 }, { ingId: 'milho', qty: 90 }, { ingId: 'batata_palha', qty: 75 }, { ingId: 'parmesao', qty: 45 }
  ]},

  // ADICIONAIS
  { id: 'add_mussarela', name: 'Adicional — Mussarela Extra (porção)', ingredients: [{ ingId: 'mussarela', qty: 80 }] },
  { id: 'add_cheddar', name: 'Adicional — Cheddar (porção)', ingredients: [{ ingId: 'cheddar', qty: 80 }] },
  { id: 'add_catupiry', name: 'Adicional — Catupiry (porção)', ingredients: [{ ingId: 'catupiry', qty: 80 }] },
  { id: 'add_bacon', name: 'Adicional — Bacon (porção)', ingredients: [{ ingId: 'bacon', qty: 80 }] },
  { id: 'add_calabresa', name: 'Adicional — Calabresa (porção)', ingredients: [{ ingId: 'calabresa', qty: 80 }] },
  { id: 'add_frango', name: 'Adicional — Frango (porção)', ingredients: [{ ingId: 'frango', qty: 80 }] },
  { id: 'add_carne', name: 'Adicional — Carne Moída (porção)', ingredients: [{ ingId: 'carne_moida', qty: 80 }] },
  { id: 'add_batata_palha', name: 'Adicional — Batata Palha (porção)', ingredients: [{ ingId: 'batata_palha', qty: 60 }] },
  { id: 'add_molho_vermelho', name: 'Adicional — Molho Vermelho/Pomodoro (porção)', ingredients: [{ ingId: 'molho_tomate', qty: 100 }] }
];

let db = loadDB();
let editingDishId = null;
let restockIngId = null;

function loadDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return { ingredients: DEFAULT_INGREDIENTS, dishes: DEFAULT_DISHES, sales: [] };
}

function saveDB() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function switchTab(name, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('panel-' + name).classList.add('active');
  renderAll();
}

function getIng(id) { return db.ingredients.find(i => i.id === id); }

function maxDishesFor(dish) {
  let min = Infinity;
  dish.ingredients.forEach(item => {
    const ing = getIng(item.ingId);
    if (!ing || item.qty <= 0) return;
    const possible = Math.floor(ing.stock / item.qty);
    if (possible < min) min = possible;
  });
  return isFinite(min) ? Math.max(0, min) : 0;
}

function limitingIngredient(dish) {
  let min = Infinity, limiter = null;
  dish.ingredients.forEach(item => {
    const ing = getIng(item.ingId);
    if (!ing || item.qty <= 0) return;
    const possible = Math.floor(ing.stock / item.qty);
    if (possible < min) { min = possible; limiter = ing; }
  });
  return limiter;
}

function renderDishes() {
  const list = document.getElementById('dish-list');
  list.innerHTML = db.dishes.map(dish => {
    const max = maxDishesFor(dish);
    const lim = limitingIngredient(dish);
    const ingText = dish.ingredients.map(i => {
      const ing = getIng(i.ingId);
      return ing && i.qty > 0 ? `${ing.name}: ${i.qty}${ing.unit}` : '';
    }).filter(Boolean).join(' • ');

    return `
      <div class="dish-card">
        <div class="dish-title">${dish.name}</div>
        <div class="dish-can">Dá para produzir: ${max} prato(s)</div>
        ${lim ? `<div class="muted">Limitado por: ${lim.name} (${lim.stock}${lim.unit})</div>` : ''}
        <div class="dish-ing">${ingText || 'Sem ingredientes vinculados'}</div>
        <div class="dish-actions">
          <button class="btn green small" onclick="sellDish('${dish.id}')">+1 Venda</button>
          <button class="btn small" onclick="openDishModal('${dish.id}')">Editar</button>
          <button class="btn red small" onclick="removeDish('${dish.id}')">Remover</button>
        </div>
      </div>
    `;
  }).join('');
}

function removeDish(id) {
  if (!confirm('Remover este prato da ficha técnica?')) return;
  db.dishes = db.dishes.filter(d => d.id !== id);
  saveDB(); renderAll();
}

function sellDish(id) {
  const dish = db.dishes.find(d => d.id === id);
  if (!dish) return;
  if (maxDishesFor(dish) <= 0) { alert('Estoque insuficiente para produzir este prato!'); return; }
  dish.ingredients.forEach(item => {
    const ing = getIng(item.ingId);
    if (ing && item.qty > 0) ing.stock = Math.max(0, ing.stock - item.qty);
  });
  db.sales.unshift({ dishName: dish.name, ts: Date.now() });
  if (db.sales.length > 100) db.sales.length = 100;
  saveDB(); renderAll();
}

function renderStock() {
  const list = document.getElementById('stock-list');
  list.innerHTML = db.ingredients.map(ing => {
    const low = ing.stock <= 200;
    return `
      <div class="card">
        <div class="row" style="border:none; padding:0; flex-wrap:wrap;">
          <div>
            <strong style="font-size:0.9rem;">${ing.name}</strong>
            <div class="muted">${ing.stock} ${ing.unit}</div>
          </div>
          <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
            <span class="badge ${low ? 'low' : 'ok'}">${low ? 'Baixo' : 'OK'}</span>
            <button class="btn green small" onclick="openRestock('${ing.id}')">Ajustar</button>
            <button class="btn red small" onclick="removeIngredient('${ing.id}')">Remover</button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function removeIngredient(id) {
  const ing = getIng(id);
  if (!ing) return;
  if (!confirm(`Remover o ingrediente "${ing.name}" do estoque?`)) return;
  db.ingredients = db.ingredients.filter(i => i.id !== id);
  db.dishes.forEach(d => { d.ingredients = d.ingredients.filter(it => it.ingId !== id); });
  saveDB(); renderAll();
}

function renderSales() {
  const list = document.getElementById('sales-list');
  list.innerHTML = db.dishes.map(dish => {
    const max = maxDishesFor(dish);
    return `
      <div class="card">
        <div class="row" style="border:none; padding:0;">
          <div>
            <strong>${dish.name}</strong>
            <div class="muted">Produção possível: ${max}</div>
          </div>
          <button class="btn green" onclick="sellDish('${dish.id}')">+1 Venda</button>
        </div>
      </div>
    `;
  }).join('');

  const hist = document.getElementById('sales-history');
  if (db.sales.length === 0) hist.textContent = 'Nenhuma venda registrada ainda.';
  else hist.innerHTML = db.sales.slice(0, 20).map(s => {
    const d = new Date(s.ts);
    return `<div>• ${s.dishName} — ${d.toLocaleString('pt-BR')}</div>`;
  }).join('');
}

function clearSalesHistory() {
  if (!confirm('Tem certeza que deseja limpar todo o histórico de vendas?')) return;
  db.sales = [];
  saveDB(); renderAll();
  alert('Histórico limpo!');
}

function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

function openIngredientModal() {
  document.getElementById('ing-name').value = '';
  document.getElementById('ing-unit').value = 'g';
  document.getElementById('ing-stock').value = '';
  openModal('modal-ing');
}

function saveIngredient() {
  const name = document.getElementById('ing-name').value.trim();
  const unit = document.getElementById('ing-unit').value;
  const stock = parseFloat(document.getElementById('ing-stock').value) || 0;
  if (!name) { alert('Informe o nome do ingrediente.'); return; }
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '_') + '_' + Date.now().toString().slice(-4);
  db.ingredients.push({ id, name, unit, stock });
  saveDB(); closeModal('modal-ing'); renderAll();
}

function openRestock(ingId) {
  restockIngId = ingId;
  const ing = getIng(ingId);
  document.getElementById('restock-title').textContent = `Ajustar: ${ing.name} (${ing.unit})`;
  document.getElementById('restock-qty').value = '';
  openModal('modal-restock');
}

function confirmRestock() {
  const qty = parseFloat(document.getElementById('restock-qty').value);
  if (!qty || isNaN(qty)) { alert('Informe uma quantidade válida (positiva ou negativa).'); return; }
  const ing = getIng(restockIngId);
  if (ing) { ing.stock = Math.max(0, ing.stock + qty); saveDB(); }
  closeModal('modal-restock'); renderAll();
}

function openDishModal(dishId = null) {
  editingDishId = dishId;
  const modalTitle = document.getElementById('dish-modal-title');
  const nameInput = document.getElementById('dish-name');
  const ingContainer = document.getElementById('dish-ingredients-inputs');
  ingContainer.innerHTML = '';

  if (dishId) {
    const dish = db.dishes.find(d => d.id === dishId);
    if (!dish) return;
    modalTitle.textContent = 'Editar prato';
    nameInput.value = dish.name;
    dish.ingredients.forEach(item => addIngredientRow(item.ingId, item.qty));
  } else {
    modalTitle.textContent = 'Novo prato';
    nameInput.value = '';
    addIngredientRow();
  }
  openModal('modal-dish');
}

function addIngredientRow(ingId = '', qty = '') {
  const container = document.getElementById('dish-ingredients-inputs');
  const row = document.createElement('div');
  row.style.display = 'flex';
  row.style.gap = '8px';
  row.style.marginTop = '8px';

  const options = db.ingredients.map(i =>
    `<option value="${i.id}" ${i.id === ingId ? 'selected' : ''}>${i.name} (${i.unit})</option>`
  ).join('');

  row.innerHTML = `
    <select class="dish-ing-select" style="flex:2; margin-top:0;">${options}</select>
    <input class="dish-ing-qty" type="number" min="1" step="1" value="${qty}" placeholder="Qtd" style="flex:1; margin-top:0;" />
    <button class="btn red small" onclick="this.parentElement.remove()">X</button>
  `;
  container.appendChild(row);
}

function saveDish() {
  const name = document.getElementById('dish-name').value.trim();
  if (!name) { alert('Informe o nome do prato.'); return; }
  const rows = document.querySelectorAll('#dish-ingredients-inputs > div');
  const ingredients = [];
  rows.forEach(r => {
    const sel = r.querySelector('.dish-ing-select');
    const qty = parseFloat(r.querySelector('.dish-ing-qty').value);
    if (sel && qty > 0) ingredients.push({ ingId: sel.value, qty });
  });
  if (ingredients.length === 0) { alert('Adicione pelo menos um ingrediente com quantidade.'); return; }

  if (editingDishId) {
    const dish = db.dishes.find(d => d.id === editingDishId);
    dish.name = name;
    dish.ingredients = ingredients;
  } else {
    db.dishes.push({
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, '_') + '_' + Date.now().toString().slice(-4),
      name,
      ingredients
    });
  }
  saveDB(); closeModal('modal-dish'); renderAll();
}

function renderAll() {
  renderDishes();
  renderStock();
  renderSales();
}
renderAll();

/* PWA */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('service-worker.js').catch(() => {});
  });
}

let deferredPrompt = null;
const installBtn = document.getElementById('install-btn');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  installBtn.classList.add('show');
});

installBtn.addEventListener('click', async () => {
  if (!deferredPrompt) {
    alert('Para instalar: abra o menu do navegador e escolha "Adicionar à tela de início" / "Instalar app".');
    return;
  }
  deferredPrompt.prompt();
  const choice = await deferredPrompt.userChoice;
  if (choice.outcome === 'accepted') installBtn.classList.remove('show');
  deferredPrompt = null;
});

window.addEventListener('appinstalled', () => {
  installBtn.classList.remove('show');
});