'use server'

import connectToDatabase from '@/lib/mongodb';
import Category from '@/models/Category';
import { revalidatePath } from 'next/cache';

export async function getCategories(type?: 'product' | 'material') {
  await connectToDatabase();
  try {
    const filter = type ? { type } : {};
    const categories = await Category.find(filter).sort({ name: 1 }).lean();
    return JSON.parse(JSON.stringify(categories));
  } catch (error) {
    console.error("❌ Error fetching categories:", error);
    return [];
  }
}

export async function createCategory(formData: FormData) {
  await connectToDatabase();
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const type = formData.get('type') as 'product' | 'material';

  try {
    const newCategory = new Category({ name, description, type });
    await newCategory.save();
    revalidatePath('/dashboard/settings/categories');
    return { success: true };
  } catch (error: any) {
    console.error("❌ Error creating category:", error);
    return { success: false, error: error.message };
  }
}

export async function updateCategory(id: string, formData: FormData) {
  await connectToDatabase();
  const name = formData.get('name') as string;
  const description = formData.get('description') as string;
  const type = formData.get('type') as 'product' | 'material';

  try {
    await Category.findByIdAndUpdate(id, { name, description, type });
    revalidatePath('/dashboard/settings/categories');
    return { success: true };
  } catch (error: any) {
    console.error("❌ Error updating category:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteCategory(id: string) {
  await connectToDatabase();
  try {
    await Category.findByIdAndDelete(id);
    revalidatePath('/dashboard/settings/categories');
    return { success: true };
  } catch (error: any) {
    console.error("❌ Error deleting category:", error);
    return { success: false, error: error.message };
  }
}
