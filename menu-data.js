const MENU_STORAGE_KEY = "nubite_menu";

const DEFAULT_MENU = [
  { name: "Pork Adobo", category: "Lunch", price: 75, img: "../images/pork-adobo.png", popular: true },
  { name: "Chicken Curry", category: "Lunch", price: 80, img: "../images/chicken-curry.png" },
  { name: "Pork Sinigang", category: "Lunch", price: 85, img: "../images/pork-sinigang.png", popular: true },
  { name: "Beef Caldereta", category: "Lunch", price: 90, img: "../images/beef-caldereta.png" },
  { name: "Menudo", category: "Lunch", price: 75, img: "../images/menudo.png" },
  { name: "Fried Chicken", category: "Lunch", price: 85, img: "../images/fried-chicken.png", popular: true },
  { name: "Pork Chop", category: "Lunch", price: 80, img: "../images/pork-chop.png" },
  { name: "Sisig", category: "Lunch", price: 90, img: "../images/sisig.png", popular: true },
  { name: "Chicken Tinola", category: "Lunch", price: 80, img: "../images/tinola.png" },
  { name: "Bicol Express", category: "Lunch", price: 85, img: "../images/bicol-express.png" },
  { name: "Monggo", category: "Lunch", price: 50, img: "../images/monggo.png" },
  { name: "Tortang Talong", category: "Lunch", price: 45, img: "../images/tortang-talong.png" },
  { name: "Chopsuey", category: "Lunch", price: 60, img: "../images/chopsuey.png" },
  { name: "Ginataang Gulay", category: "Lunch", price: 55, img: "../images/ginataang-gulay.png" },
  { name: "Adobong Sitaw", category: "Lunch", price: 55, img: "../images/adobong-sitaw.png" },
  { name: "Rice", category: "Lunch", price: 15, img: "../images/rice.png" },
  { name: "Hotdog", category: "Breakfast", price: 40, img: "../images/hotdog.png" },
  { name: "Egg", category: "Breakfast", price: 15, img: "../images/egg.png" },
  { name: "Meatloaf", category: "Breakfast", price: 50, img: "../images/meatloaf.png" },
  { name: "Tocino", category: "Breakfast", price: 70, img: "../images/tocino.png", popular: true },
  { name: "Fried Bangus", category: "Breakfast", price: 85, img: "../images/fried-bangus.png" },
  { name: "Water Bottle", category: "Drinks", price: 20, img: "../images/water-bottle.png" },
  { name: "Iced Tea", category: "Drinks", price: 25, img: "../images/iced-tea.png" },
  { name: "Soft Drinks", category: "Drinks", price: 30, img: "../images/softdrinks.png" }
];

const MENU_CATEGORIES = ["Breakfast", "Lunch", "Drinks"];

function slugifyName(name) {
  return String(name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function ensureMenuIds(items) {
  const used = new Set();
  return items.map((item, index) => {
    let id = item.id || `item-${slugifyName(item.name)}`;
    if (used.has(id)) id = `${id}-${index}`;
    used.add(id);
    return {
      id,
      name: item.name,
      category: item.category,
      price: Number(item.price),
      img: item.img || "../images/placeholder.png",
      popular: !!item.popular
    };
  });
}

function getMenu() {
  const stored = localStorage.getItem(MENU_STORAGE_KEY);
  if (!stored) {
    const menu = ensureMenuIds(DEFAULT_MENU);
    saveMenu(menu);
    return menu.slice();
  }
  try {
    return ensureMenuIds(JSON.parse(stored));
  } catch {
    const menu = ensureMenuIds(DEFAULT_MENU);
    saveMenu(menu);
    return menu.slice();
  }
}

function saveMenu(menu) {
  localStorage.setItem(MENU_STORAGE_KEY, JSON.stringify(ensureMenuIds(menu)));
}

function generateMenuId(name) {
  const base = `item-${slugifyName(name) || "new"}`;
  const menu = getMenu();
  if (!menu.some(item => item.id === base)) return base;
  return `${base}-${Date.now()}`;
}

function getMenuItem(id) {
  return getMenu().find(item => item.id === id);
}

function upsertMenuItem(item) {
  const menu = getMenu();
  const normalized = {
    id: item.id || generateMenuId(item.name),
    name: String(item.name).trim(),
    category: item.category,
    price: Number(item.price),
    img: String(item.img || "").trim() || "../images/placeholder.png",
    popular: !!item.popular
  };

  const index = menu.findIndex(m => m.id === normalized.id);
  if (index >= 0) menu[index] = normalized;
  else menu.push(normalized);

  saveMenu(menu);
  return normalized;
}

function deleteMenuItem(id) {
  const menu = getMenu().filter(item => item.id !== id);
  saveMenu(menu);
}

function resetMenuToDefault() {
  saveMenu(ensureMenuIds(DEFAULT_MENU));
}
