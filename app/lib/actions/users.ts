'use server'

import mongoose from 'mongoose';
import connectToDatabase from '@/lib/mongodb';
import User from '@/models/User';
import { revalidatePath } from 'next/cache';
import bcrypt from 'bcryptjs';

export async function getUsers() {
  await connectToDatabase();
  const users = await User.find({}).sort({ createdAt: -1 }).lean();
  return JSON.parse(JSON.stringify(users));
}

export async function createUser(formData: FormData) {
  await connectToDatabase();
  
  try {
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;
    const email = formData.get('email') as string;
    const role = formData.get('role') as string;

    if (!username || !password || !role) {
      throw new Error("جميع الحقول الإلزامية مطلوبة.");
    }

    const existingUser = await User.findOne({ username: username.toLowerCase() });
    if (existingUser) {
      throw new Error("اسم المستخدم محجوز بالفعل.");
    }

    // Hash the password securely
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      password: hashedPassword,
      email,
      role
    });

    await newUser.save();
    revalidatePath('/dashboard/settings/users');
    return { success: true };
  } catch (error: any) {
    console.error("❌ Error creating user:", error);
    return { success: false, error: error.message };
  }
}

export async function updateUser(formData: FormData) {
  await connectToDatabase();
  
  try {
    const id = formData.get('id') as string;
    const username = formData.get('username') as string;
    const password = formData.get('password') as string; // Optional on edit
    const email = formData.get('email') as string;
    const role = formData.get('role') as string;

    if (!id || !username || !role) {
      throw new Error("البيانات الأساسية مطلوبة.");
    }

    const user = await User.findById(id);
    if (!user) {
      throw new Error("المستخدم غير موجود.");
    }

    // Check if username changed and exists
    if (user.username !== username.toLowerCase()) {
      const existingUser = await User.findOne({ username: username.toLowerCase() });
      if (existingUser) {
        throw new Error("اسم المستخدم محجوز بالفعل.");
      }
    }

    user.username = username;
    user.email = email;
    user.role = role;

    if (password) {
      user.password = await bcrypt.hash(password, 10);
    }

    await user.save();
    revalidatePath('/dashboard/settings/users');
    return { success: true };
  } catch (error: any) {
    console.error("❌ Error updating user:", error);
    return { success: false, error: error.message };
  }
}

export async function deleteUser(id: string) {
  await connectToDatabase();
  
  try {
    const user = await User.findById(id);
    if (!user) throw new Error("المستخدم غير موجود.");
    
    // Optional: Prevent deleting the last Admin, but for now just delete.
    // If we want to prevent self-deletion, we should pass currentUserId.
    // But since it's an admin action, we trust them.
    
    await User.findByIdAndDelete(id);
    revalidatePath('/dashboard/settings/users');
    return { success: true };
  } catch (error: any) {
    console.error("❌ Error deleting user:", error);
    return { success: false, error: error.message };
  }
}
