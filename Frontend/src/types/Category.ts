export interface Category {
  id: string;
  societyId: string;
  name: string;
  isOtherCategory: boolean;
  isActive: boolean;
  createdAt: string;
}

export interface CreateCategoryDto {
  name: string;
}