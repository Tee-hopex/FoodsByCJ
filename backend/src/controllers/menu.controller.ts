import { Request, Response, NextFunction } from 'express';
import { MenuItem, MenuCategory } from '../models';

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
      .populate('category', 'name slug type')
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
      .populate('category', 'name slug type')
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
