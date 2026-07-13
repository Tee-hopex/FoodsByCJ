import { Request, Response, NextFunction } from 'express';
import { MenuItem, MenuCategory } from '../models';
import { menuItemSchema, updateMenuItemSchema } from '../validators/menuItem.validator';
import { categorySchema, updateCategorySchema } from '../validators/category.validator';
import { slugify } from '../lib/slugify';

// GET /api/menu
export async function getMenuItems(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const { category, search, featured } = req.query as {
      category?: string;
      search?: string;
      featured?: string;
    };

    const filter: Record<string, unknown> = { isAvailable: true };

    if (featured === 'true') {
      filter.isFeatured = true;
    }

    if (category) {
      const cat = await MenuCategory.findOne({ slug: category }).lean();
      if (!cat) {
        res.json({ success: true, data: [] });
        return;
      }
      filter.category = cat._id;
    }

    if (search) {
      filter.$text = { $search: search };
    }

    const items = await MenuItem.find(filter)
      .populate('category', 'name slug')
      .sort({ isFeatured: -1, name: 1 })
      .lean();

    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
}

// GET /api/menu/:slug
export async function getMenuItemBySlug(
  req: Request<{ slug: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const item = await MenuItem.findOne({ slug: req.params.slug })
      .populate('category', 'name slug')
      .lean();

    if (!item) {
      res.status(404).json({ success: false, error: 'Menu item not found.' });
      return;
    }

    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
}

// GET /api/categories
export async function getCategories(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const categories = await MenuCategory.find().sort({ order: 1, name: 1 }).lean();
    res.json({ success: true, data: categories });
  } catch (error) {
    next(error);
  }
}

// ── Admin: Menu Items ────────────────────────────────────────────────────

// GET /api/admin/menu (all items, including unavailable ones)
export async function adminGetMenuItems(
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const items = await MenuItem.find()
      .populate('category', 'name slug')
      .sort({ createdAt: -1 })
      .lean();
    res.json({ success: true, data: items });
  } catch (error) {
    next(error);
  }
}

// POST /api/admin/menu
export async function createMenuItem(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = menuItemSchema.parse(req.body);
    const item = await MenuItem.create({ ...parsed, slug: slugify(parsed.name) });
    res.status(201).json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
}

// PUT /api/admin/menu/:id
export async function updateMenuItem(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = updateMenuItemSchema.parse(req.body);
    const update: Record<string, unknown> = { ...parsed };
    if (parsed.name) update.slug = slugify(parsed.name);

    // A menu item has either a flat price or size variants, never both —
    // clear whichever side the form isn't actively sending so stale data
    // from a previous pricing mode doesn't linger.
    const unset: Record<string, 1> = {};
    if (parsed.variants && parsed.variants.length > 0) {
      delete update.price;
      delete update.priceNote;
      unset.price = 1;
      unset.priceNote = 1;
    } else if (parsed.price !== undefined) {
      delete update.variants;
      unset.variants = 1;
    }

    const item = await MenuItem.findByIdAndUpdate(
      req.params.id,
      { $set: update, ...(Object.keys(unset).length ? { $unset: unset } : {}) },
      { new: true, runValidators: true }
    );
    if (!item) {
      res.status(404).json({ success: false, error: 'Menu item not found.' });
      return;
    }
    res.json({ success: true, data: item });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/admin/menu/:id
export async function deleteMenuItem(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id);
    if (!item) {
      res.status(404).json({ success: false, error: 'Menu item not found.' });
      return;
    }
    res.json({ success: true, message: 'Menu item deleted.' });
  } catch (error) {
    next(error);
  }
}

// ── Admin: Categories ────────────────────────────────────────────────────

// POST /api/admin/categories
export async function createCategory(
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = categorySchema.parse(req.body);
    const category = await MenuCategory.create({ ...parsed, slug: slugify(parsed.name) });
    res.status(201).json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
}

// PUT /api/admin/categories/:id
export async function updateCategory(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const parsed = updateCategorySchema.parse(req.body);
    const update: Record<string, unknown> = { ...parsed };
    if (parsed.name) update.slug = slugify(parsed.name);

    const category = await MenuCategory.findByIdAndUpdate(req.params.id, { $set: update }, {
      new: true,
      runValidators: true,
    });
    if (!category) {
      res.status(404).json({ success: false, error: 'Category not found.' });
      return;
    }
    res.json({ success: true, data: category });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/admin/categories/:id
export async function deleteCategory(
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const inUse = await MenuItem.countDocuments({ category: req.params.id });
    if (inUse > 0) {
      res.status(409).json({
        success: false,
        error: `Cannot delete — ${inUse} menu item(s) still use this category.`,
      });
      return;
    }
    const category = await MenuCategory.findByIdAndDelete(req.params.id);
    if (!category) {
      res.status(404).json({ success: false, error: 'Category not found.' });
      return;
    }
    res.json({ success: true, message: 'Category deleted.' });
  } catch (error) {
    next(error);
  }
}
