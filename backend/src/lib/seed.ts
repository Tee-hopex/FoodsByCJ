/**
 * Database seed — run with: npm run seed
 * Loads the real FoodsbyCJ menu: Craving Boxes, Banana Bread, Chin Chin,
 * Pancakes, Rice & Pasta, Soups, Stews, and Protein.
 *
 * Images are generic Unsplash stock photos standing in per category until
 * real product photography is supplied — swap the `CATEGORY_IMAGES` map below.
 */
import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './db';
import { MenuCategory, MenuItem, Testimonial } from '../models';
import type { IMenuItemVariant, IMenuItemAddOn } from '../models/MenuItem.model';

// ── Placeholder imagery (verified-loading Unsplash stock, 1-2 per category) ──
const CATEGORY_IMAGES: Record<string, string[]> = {
  cravingBoxes: [
    'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1607478900766-efe13248b125?w=800&auto=format&fit=crop',
  ],
  bananaBread: [
    'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1622973536968-3ead9e780960?w=800&auto=format&fit=crop',
  ],
  chinChin: [
    'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800&auto=format&fit=crop',
  ],
  pancakes: [
    'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1541599468348-e96984315921?w=800&auto=format&fit=crop',
  ],
  ricePasta: [
    'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&auto=format&fit=crop',
  ],
  soups: [
    'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1550317138-10000687a72b?w=800&auto=format&fit=crop',
  ],
  stews: [
    'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1553163147-622ab57be1c7?w=800&auto=format&fit=crop',
  ],
  protein: [
    'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&auto=format&fit=crop',
  ],
};

function img(category: keyof typeof CATEGORY_IMAGES, i: number): string {
  const set = CATEGORY_IMAGES[category];
  return set[i % set.length];
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[()&/]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

// Builds size/quantity-variant items (rice, pasta, soups, stews) sharing one price shape.
function variantItem(
  name: string,
  variants: [string, number][],
  categoryKey: keyof typeof CATEGORY_IMAGES,
  imgIndex: number,
  categoryId: mongoose.Types.ObjectId,
  opts: { description?: string; dietaryTags?: string[]; isFeatured?: boolean } = {}
) {
  return {
    name,
    slug: slugify(name),
    description: opts.description ?? `${name}, made fresh to order.`,
    variants: variants.map(([label, price]): IMenuItemVariant => ({ label, price })),
    image: img(categoryKey, imgIndex),
    category: categoryId,
    dietaryTags: opts.dietaryTags ?? [],
    isFeatured: opts.isFeatured ?? false,
  };
}

async function seed() {
  await connectDB();

  console.log('🌱 Seeding database with the real FoodsbyCJ menu...');

  await Promise.all([
    MenuCategory.deleteMany({}),
    MenuItem.deleteMany({}),
    Testimonial.deleteMany({}),
  ]);

  // ── Categories ──────────────────────────────────────────────
  const [cravingBoxesCat, bananaBreadCat, chinChinCat, pancakesCat, ricePastaCat, soupsCat, stewsCat, proteinCat] =
    await MenuCategory.insertMany([
      { name: 'Craving Boxes', slug: 'craving-boxes', order: 1, description: 'A little bit of everything you love, in one box.' },
      { name: 'Banana Bread', slug: 'banana-bread', order: 2, description: 'Soft, moist banana bread in every flavor — by the slice, size, or curated pack.' },
      { name: 'Chin Chin', slug: 'chin-chin', order: 3, description: 'Crunchy, made-with-love chin chin, by the pack.' },
      { name: 'Pancakes', slug: 'pancakes', order: 4, description: 'Soft, fluffy pancakes — classic, fruity, chocolatey, or fully loaded.' },
      { name: 'Rice & Pasta', slug: 'rice-pasta', order: 5, description: 'Party-ready rice and pasta, made in bulk for any gathering.' },
      { name: 'Soups', slug: 'soups', order: 6, description: 'Rich, traditional Nigerian soups by the size.' },
      { name: 'Stews', slug: 'stews', order: 7, description: 'Slow-cooked stews by the size.' },
      { name: 'Protein', slug: 'protein', order: 8, description: 'Peppered proteins and sides, priced by portion.' },
    ]);

  // ── Craving Boxes ───────────────────────────────────────────
  const cravingAddOns: IMenuItemAddOn[] = [
    { name: 'Extra Banana Bread', price: 1500 },
    { name: 'Extra Donut', price: 500 },
    { name: 'Extra Sausage Roll', price: 800 },
  ];

  await MenuItem.insertMany([
    {
      name: 'Mini Craving Box',
      slug: 'mini-craving-box',
      description: 'A little bit of everything you love in one box — perfect for treating yourself or a quick gift.',
      price: 10000,
      includes: ['2 Mini Banana Bread Slices', '2 Mini Donuts', '2 Samosas', '2 Spring Rolls', 'Small Chin Chin Pack'],
      addOns: cravingAddOns,
      image: img('cravingBoxes', 0),
      category: cravingBoxesCat._id,
      dietaryTags: [],
      isFeatured: true,
    },
    {
      name: 'Regular Craving Box',
      slug: 'regular-craving-box',
      description: 'Our most popular box — a generous mix of banana bread, donuts, samosas, spring rolls, chin chin, and puff puff.',
      price: 15000,
      includes: ['4 Mini Banana Bread Slices', '4 Mini Donuts', '4 Samosas', '4 Spring Rolls', 'Medium Chin Chin Pack', '2 Puff Puff'],
      addOns: cravingAddOns,
      image: img('cravingBoxes', 1),
      category: cravingBoxesCat._id,
      dietaryTags: [],
      isFeatured: true,
    },
    {
      name: 'Deluxe Craving Box',
      slug: 'deluxe-craving-box',
      description: 'The full spread — our biggest Craving Box, loaded with every snack we make. Perfect for parties and office treats.',
      price: 20000,
      includes: ['6 Mini Banana Bread Slices', '6 Mini Donuts', '6 Samosas', '6 Spring Rolls', 'Medium Chin Chin Pack', '4 Puff Puff', '2 Sausage Rolls'],
      addOns: cravingAddOns,
      image: img('cravingBoxes', 0),
      category: cravingBoxesCat._id,
      dietaryTags: [],
      isFeatured: true,
    },

    // ── Banana Bread flavors (Mini / Midi / Maxi / Regular) ────
    ...(
      [
        ['Classic Plain Banana Bread', 1500, 3500, 5000, 8000],
        ['Oreo Banana Bread', 1500, 3500, 5000, 8000],
        ['Coconut Flakes Banana Bread', 2000, 4500, 6500, 9500],
        ['Sprinkle Banana Bread', 1500, 3500, 5000, 8000],
        ['Raisin Banana Bread', 1500, 3500, 5000, 8000],
        ['Double Chocolate Banana Bread', 2000, 4500, 6500, 9500],
        ['Red Velvet Banana Bread', 2000, 4500, 6500, 9500],
        ['Chocolate Banana Bread', 1500, 3500, 5000, 8000],
      ] as [string, number, number, number, number][]
    ).map(([name, mini, midi, maxi, regular], i) => ({
      name,
      slug: slugify(name),
      description: `Soft, moist ${name.replace(' Banana Bread', '').toLowerCase()} banana bread, baked fresh.`,
      variants: [
        { label: 'Mini', price: mini },
        { label: 'Midi', price: midi },
        { label: 'Maxi', price: maxi },
        { label: 'Regular', price: regular },
      ],
      image: img('bananaBread', i),
      category: bananaBreadCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    })),

    // ── Banana Bread curated packs ──────────────────────────────
    {
      name: 'The Banana Bliss Box',
      slug: 'banana-bliss-box',
      description: 'A mini pack of 4 — one plain, one Oreo, one Lotus Biscoff, one coconut. A little bit of everything.',
      price: 9200,
      priceNote: 'pack of 4 minis',
      includes: ['1 Plain Banana Bread', '1 Oreo Banana Bread', '1 Lotus Biscoff Banana Bread', '1 Coconut Banana Bread'],
      image: img('bananaBread', 0),
      category: bananaBreadCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: true,
    },
    {
      name: 'The Sweet Escape Box',
      slug: 'sweet-escape-box',
      description: 'A mini pack of 4 — plain, almond, Oreo, and white chocolate banana bread.',
      price: 10200,
      priceNote: 'pack of 4 minis',
      includes: ['1 Plain Banana Bread', '1 Almond Banana Bread', '1 Oreo Banana Bread', '1 White Chocolate Banana Bread'],
      image: img('bananaBread', 1),
      category: bananaBreadCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },
    {
      name: 'The Treat Yourself Pack',
      slug: 'treat-yourself-pack',
      description: 'A mini pack of 6 flavors — plain, coconut & almond, Oreo, Lotus Biscoff, double chocolate, and coconut.',
      price: 14200,
      priceNote: 'pack of 6 minis',
      includes: [
        '1 Plain Banana Bread',
        '1 Coconut & Almond Banana Bread',
        '1 Oreo Banana Bread',
        '1 Lotus Biscoff Banana Bread',
        '1 Double Chocolate Banana Bread',
        '1 Coconut Banana Bread',
      ],
      image: img('bananaBread', 0),
      category: bananaBreadCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },
    {
      name: 'The Ultimate Enjoyment Pack',
      slug: 'ultimate-enjoyment-pack',
      description: 'Our biggest mini pack — 8 minis covering every flavor we bake.',
      price: 19000,
      priceNote: 'pack of 8 minis',
      includes: [
        '1 Plain Banana Bread',
        '1 Coconut Banana Bread',
        '1 Almond Banana Bread',
        '1 White Chocolate Banana Bread',
        '1 Oreo Banana Bread',
        '1 Lotus Biscoff Banana Bread',
        '1 Double Chocolate Banana Bread',
        '1 Coconut & Almond Banana Bread',
      ],
      image: img('bananaBread', 1),
      category: bananaBreadCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: true,
    },
    {
      name: 'Banana Bread Mini Lunch Pack',
      slug: 'banana-bread-mini-lunch-pack',
      description: 'Soft, moist banana bread minis paired with a refreshing drink — perfect for lunch or a snack on the go.',
      price: 6000,
      priceNote: 'pack of 4 minis + a drink',
      includes: ['4 Mini Banana Bread', '1 Soft Drink'],
      image: img('bananaBread', 0),
      category: bananaBreadCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },

    // ── Chin Chin ────────────────────────────────────────────────
    {
      name: 'Small Chin Chin Pack',
      slug: 'small-chin-chin-pack',
      description: 'Crunchy, lightly sweet chin chin — our small pack, perfect for snacking.',
      price: 1000,
      image: img('chinChin', 0),
      category: chinChinCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },
    {
      name: 'Medium Chin Chin Pack',
      slug: 'medium-chin-chin-pack',
      description: 'Our medium chin chin pack — great for sharing.',
      price: 2500,
      image: img('chinChin', 1),
      category: chinChinCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: true,
    },
    {
      name: 'Large Chin Chin Pack',
      slug: 'large-chin-chin-pack',
      description: 'A large pack of our crunchy chin chin — bulk orders and custom packaging available.',
      price: 4000,
      image: img('chinChin', 0),
      category: chinChinCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },
    {
      name: 'Extra Large Chin Chin Pack',
      slug: 'extra-large-chin-chin-pack',
      description: 'Our biggest chin chin pack — ideal for weddings, parties, and corporate gifting.',
      price: 6000,
      image: img('chinChin', 1),
      category: chinChinCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },

    // ── Pancakes ─────────────────────────────────────────────────
    {
      name: 'Classic Pancakes',
      slug: 'classic-pancakes',
      description: 'Plain, Butter, or Vanilla pancakes — soft, fluffy, and simple.',
      priceNote: 'Ask for pricing',
      image: img('pancakes', 0),
      category: pancakesCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },
    {
      name: 'Fruit Pancakes',
      slug: 'fruit-pancakes',
      description: 'Banana, Strawberry, Blueberry, or Mixed Fruit pancakes.',
      priceNote: 'Ask for pricing',
      image: img('pancakes', 1),
      category: pancakesCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: true,
    },
    {
      name: 'Chocolate Pancakes',
      slug: 'chocolate-pancakes',
      description: 'Chocolate Chip, Double Chocolate, or Oreo pancakes.',
      priceNote: 'Ask for pricing',
      image: img('pancakes', 0),
      category: pancakesCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },
    {
      name: 'Specialty Pancakes',
      slug: 'specialty-pancakes',
      description: 'Red Velvet, Cinnamon, Coconut, or Peanut Butter pancakes.',
      priceNote: 'Ask for pricing',
      image: img('pancakes', 1),
      category: pancakesCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },
    {
      name: 'Pancakes with Syrup',
      slug: 'pancakes-with-syrup',
      description: 'A classic stack finished with maple syrup.',
      priceNote: 'Ask for pricing',
      image: img('pancakes', 0),
      category: pancakesCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },
    {
      name: 'Pancakes with Fruits & Honey',
      slug: 'pancakes-with-fruits-honey',
      description: 'A fluffy stack topped with fresh fruit and honey.',
      priceNote: 'Ask for pricing',
      image: img('pancakes', 1),
      category: pancakesCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },
    {
      name: 'Pancakes with Ice Cream',
      slug: 'pancakes-with-ice-cream',
      description: 'Warm pancakes with a scoop of ice cream and chocolate sauce.',
      priceNote: 'Ask for pricing',
      image: img('pancakes', 0),
      category: pancakesCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },
    {
      name: 'Pancakes with Sausage & Eggs',
      slug: 'pancakes-with-sausage-eggs',
      description: 'A hearty stack served with sausage and a fried egg.',
      priceNote: 'Ask for pricing',
      image: img('pancakes', 1),
      category: pancakesCat._id,
      dietaryTags: [],
      isFeatured: false,
    },
    {
      name: 'Pancakes Breakfast Platter',
      slug: 'pancakes-breakfast-platter',
      description: 'A perfect way to start your day — made fresh, made for you.',
      priceNote: 'Ask for pricing',
      includes: ['Fluffy Pancakes', 'Scrambled Eggs', 'Sausage', 'Baked Beans', 'Fresh Fruit', 'Toasted Bread'],
      image: img('pancakes', 0),
      category: pancakesCat._id,
      dietaryTags: [],
      isFeatured: true,
    },

    // ── Rice & Pasta ─────────────────────────────────────────────
    variantItem('Smoky Party Jollof', [['2.5L', 30000], ['3.5L', 40000], ['5L', 50000]], 'ricePasta', 0, ricePastaCat._id, { isFeatured: true }),
    variantItem('Asun Jollof Rice', [['2.5L', 40000], ['3.5L', 50000], ['5L', 60000]], 'ricePasta', 1, ricePastaCat._id, { dietaryTags: ['spicy'] }),
    variantItem('Liver Fried Rice', [['2.5L', 30000], ['3.5L', 40000], ['5L', 50000]], 'ricePasta', 2, ricePastaCat._id),
    variantItem('Native Rice', [['2.5L', 40000], ['3.5L', 55000], ['5L', 65000]], 'ricePasta', 0, ricePastaCat._id),
    variantItem('Coconut Rice', [['2.5L', 45000], ['3.5L', 55000], ['5L', 65000]], 'ricePasta', 1, ricePastaCat._id, { dietaryTags: ['vegetarian'] }),
    variantItem('Ofada Rice', [['2.5L', 15000], ['3.5L', 25000], ['5L', 30000]], 'ricePasta', 2, ricePastaCat._id),
    variantItem('Seafood Rice', [['2.5L', 60000], ['3.5L', 75000], ['5L', 90000]], 'ricePasta', 0, ricePastaCat._id, { isFeatured: true }),
    variantItem('Coconut Jollof', [['2.5L', 43000], ['3.5L', 52000], ['5L', 62000]], 'ricePasta', 1, ricePastaCat._id, { dietaryTags: ['vegetarian'] }),
    variantItem('Coconut Fried Rice', [['2.5L', 43000], ['3.5L', 53000], ['5L', 63000]], 'ricePasta', 2, ricePastaCat._id, { dietaryTags: ['vegetarian'] }),
    variantItem('White Rice', [['2.5L', 18000], ['3.5L', 25000], ['5L', 35000]], 'ricePasta', 0, ricePastaCat._id, { dietaryTags: ['vegetarian', 'vegan'] }),
    variantItem('Jollof Spaghetti', [['2.5L', 30000], ['3.5L', 40000], ['5L', 50000]], 'ricePasta', 1, ricePastaCat._id),
    variantItem('Native Pasta', [['2.5L', 35000], ['3.5L', 45000], ['5L', 55000]], 'ricePasta', 2, ricePastaCat._id),
    variantItem('Asun Pasta', [['2.5L', 40000], ['3.5L', 55000], ['5L', 65000]], 'ricePasta', 0, ricePastaCat._id, { dietaryTags: ['spicy'] }),
    variantItem('Meatball Spaghetti', [['2.5L', 40000], ['3.5L', 55000], ['5L', 60000]], 'ricePasta', 1, ricePastaCat._id),

    // ── Soups ──────────────────────────────────────────────────────
    variantItem('Egusi Soup', [['2.5L', 45000], ['3.5L', 60000], ['5L', 70000]], 'soups', 0, soupsCat._id),
    variantItem('Afang Soup', [['2.5L', 50000], ['3.5L', 60000], ['5L', 70000]], 'soups', 1, soupsCat._id),
    variantItem('Efo Riro', [['2.5L', 40000], ['3.5L', 60000], ['5L', 70000]], 'soups', 0, soupsCat._id),
    variantItem('Okro Soup', [['2.5L', 40000], ['3.5L', 50000], ['5L', 60000]], 'soups', 1, soupsCat._id),
    variantItem('Seafood Okro Soup', [['2.5L', 60000], ['3.5L', 80000], ['5L', 100000]], 'soups', 0, soupsCat._id, { isFeatured: true }),
    variantItem('Ogbono Soup', [['2.5L', 43000], ['3.5L', 60000], ['5L', 68000]], 'soups', 1, soupsCat._id),
    variantItem('Edikang Ikong', [['2.5L', 50000], ['3.5L', 60000], ['5L', 70000]], 'soups', 0, soupsCat._id),

    // ── Stews ──────────────────────────────────────────────────────
    variantItem('Beef Stew', [['2.5L', 50000], ['3.5L', 60000], ['5L', 70000]], 'stews', 0, stewsCat._id),
    variantItem('Cowleg Stew', [['2.5L', 50000], ['3.5L', 60000], ['5L', 70000]], 'stews', 1, stewsCat._id),
    variantItem('Fish Stew (Hake/Titus)', [['2.5L', 45000], ['3.5L', 60000], ['5L', 70000]], 'stews', 0, stewsCat._id),
    variantItem('Bukka Stew', [['2.5L', 50000], ['3.5L', 60000], ['5L', 70000]], 'stews', 1, stewsCat._id),
    variantItem('Turkey Stew', [['2.5L', 56000], ['3.5L', 60000], ['5L', 80000]], 'stews', 0, stewsCat._id),
    variantItem('Chicken Stew', [['2.5L', 55000], ['3.5L', 60000], ['5L', 70000]], 'stews', 1, stewsCat._id, { isFeatured: true }),
    variantItem('Goat Meat Stew', [['2.5L', 55000], ['3.5L', 65000], ['5L', 75000]], 'stews', 0, stewsCat._id),
    variantItem('Ayamashe (Ofada Stew)', [['2.5L', 55000], ['3.5L', 65000], ['5L', 75000]], 'stews', 1, stewsCat._id, { dietaryTags: ['spicy'] }),
    variantItem('Fresh Fish / Catfish Stew', [['2.5L', 60000], ['3.5L', 65000], ['5L', 80000]], 'stews', 0, stewsCat._id),

    // ── Protein ──────────────────────────────────────────────────
    {
      name: 'Peppered Chicken',
      slug: 'peppered-chicken',
      description: 'Fried chicken tossed in our signature pepper sauce.',
      price: 40000,
      priceNote: 'per 10pcs',
      image: img('protein', 0),
      category: proteinCat._id,
      dietaryTags: ['spicy'],
      isFeatured: true,
    },
    {
      name: 'Peppered Fish Hake',
      slug: 'peppered-fish-hake',
      description: 'Fried hake fish tossed in pepper sauce.',
      price: 40000,
      priceNote: 'per 10pcs',
      image: img('protein', 1),
      category: proteinCat._id,
      dietaryTags: ['spicy'],
      isFeatured: false,
    },
    {
      name: 'Peppered Beef',
      slug: 'peppered-beef',
      description: 'Tender fried beef in pepper sauce.',
      price: 25000,
      priceNote: 'per 10pcs',
      image: img('protein', 0),
      category: proteinCat._id,
      dietaryTags: ['spicy'],
      isFeatured: false,
    },
    {
      name: 'Peppered Pomo',
      slug: 'peppered-pomo',
      description: 'Cow skin (pomo) in a rich pepper sauce.',
      price: 20000,
      priceNote: 'per 10pcs',
      image: img('protein', 1),
      category: proteinCat._id,
      dietaryTags: ['spicy'],
      isFeatured: false,
    },
    {
      name: 'Peppered Croaker',
      slug: 'peppered-croaker',
      description: 'Fried croaker fish tossed in pepper sauce.',
      price: 40000,
      priceNote: 'per 10pcs',
      image: img('protein', 0),
      category: proteinCat._id,
      dietaryTags: ['spicy'],
      isFeatured: false,
    },
    {
      name: 'Pepper Turkey Cut',
      slug: 'pepper-turkey-cut',
      description: 'Turkey cuts fried and finished in pepper sauce.',
      price: 45000,
      priceNote: 'per 10pcs',
      image: img('protein', 1),
      category: proteinCat._id,
      dietaryTags: ['spicy'],
      isFeatured: false,
    },
    {
      name: 'Peppered Turkey',
      slug: 'peppered-turkey-full',
      description: 'A full peppered turkey — great for larger gatherings.',
      price: 80000,
      priceNote: 'full',
      image: img('protein', 0),
      category: proteinCat._id,
      dietaryTags: ['spicy'],
      isFeatured: true,
    },
    {
      name: 'Peppered Goat Meat',
      slug: 'peppered-goat-meat',
      description: 'Slow-cooked goat meat finished in pepper sauce.',
      price: 30000,
      priceNote: 'per 10pcs',
      image: img('protein', 1),
      category: proteinCat._id,
      dietaryTags: ['spicy'],
      isFeatured: false,
    },
    {
      name: 'Peppered Snail',
      slug: 'peppered-snail',
      description: 'Peppered snail, a delicacy done right.',
      price: 75000,
      priceNote: 'per 10pcs',
      image: img('protein', 0),
      category: proteinCat._id,
      dietaryTags: ['spicy'],
      isFeatured: false,
    },
    {
      name: 'Boiled Egg',
      slug: 'boiled-egg',
      description: 'A simple, protein-packed side.',
      price: 500,
      priceNote: 'per egg',
      image: img('protein', 1),
      category: proteinCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },
    {
      name: 'Fried Plantain',
      slug: 'fried-plantain',
      description: 'Sweet, golden fried plantain.',
      price: 25000,
      image: img('protein', 0),
      category: proteinCat._id,
      dietaryTags: ['vegetarian', 'vegan'],
      isFeatured: false,
    },
    {
      name: 'Moi Moi Egg',
      slug: 'moi-moi-egg',
      description: 'Steamed bean pudding with egg.',
      price: 30000,
      image: img('protein', 1),
      category: proteinCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },
    {
      name: 'Moi Moi (Egg & Fish)',
      slug: 'moi-moi-egg-fish',
      description: 'Steamed bean pudding with egg and fish.',
      price: 40000,
      image: img('protein', 0),
      category: proteinCat._id,
      dietaryTags: [],
      isFeatured: false,
    },
    {
      name: 'Ewa Agoyin',
      slug: 'ewa-agoyin',
      description: 'Mashed beans served with our signature Agoyin sauce.',
      price: 30000,
      image: img('protein', 1),
      category: proteinCat._id,
      dietaryTags: ['vegetarian'],
      isFeatured: false,
    },
  ]);

  // ── Testimonials ─────────────────────────────────────────────
  await Testimonial.insertMany([
    {
      authorName: 'Amaka O.',
      eventType: 'Craving Box order',
      rating: 5,
      quote: 'The Deluxe Craving Box was a huge hit at our office party — everyone wanted to know where the banana bread came from!',
      isFeatured: true,
    },
    {
      authorName: 'Tunde A.',
      eventType: 'Catering',
      rating: 5,
      quote: 'Ordered the Smoky Party Jollof and Peppered Chicken for a family gathering — every last grain was gone. Will be reordering.',
      isFeatured: true,
    },
    {
      authorName: 'Ifeoma N.',
      eventType: 'Banana Bread Pack',
      rating: 5,
      quote: 'The Ultimate Enjoyment Pack lives up to its name. The Lotus Biscoff flavor is unreal.',
      isFeatured: true,
    },
  ]);

  console.log('✅ Seed complete.');
  await mongoose.connection.close();
}

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
