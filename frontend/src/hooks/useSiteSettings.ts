import { useQuery } from '@tanstack/react-query';
import api from '@/lib/axios';
import { ApiResponse, SiteSettings } from '@/types';

// Mirrors the backend's seed defaults so the page never flashes empty
// content while the first fetch is in flight.
export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  phone: '0811 287 1025',
  whatsappNumber: '2348112871025',
  email: 'foodsbyCj844@gmail.com',
  instagramHandle: '@FoodsbyCJ',
  instagramUrl: 'https://instagram.com/foodsbycj',
  tiktokHandle: '@FoodsbyCJ',
  tiktokUrl: 'https://tiktok.com/@foodsbycj',
  location: 'Benin City, Edo State',
  bankName: '',
  bankAccountName: '',
  bankAccountNumber: '',
  heroHeadline: 'Every bite, made with love.',
  heroSubtext:
    'Craving Boxes, banana bread, chin chin, pancakes, and full Nigerian meals — freshly made in Benin City and ready for pickup, delivery, or your next event.',
  heroTagline: 'A little spice, a lot of love.',
  brandStoryHeading: 'Every meal tells a story.',
  brandStoryText:
    'What started as a passion for creating delicious homemade meals and snacks has grown into a brand dedicated to serving quality food made with love. We specialize in freshly baked treats, tasty snacks, and homemade delights.\n\nEvery product is prepared with carefully selected ingredients and the highest standards of hygiene — crafted to deliver great taste, freshness, and satisfaction in every order.',
};

export function useSiteSettings() {
  return useQuery({
    queryKey: ['settings'],
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<SiteSettings>>('/settings');
      return data.data ?? DEFAULT_SITE_SETTINGS;
    },
    placeholderData: DEFAULT_SITE_SETTINGS,
    staleTime: 1000 * 60 * 5,
  });
}
