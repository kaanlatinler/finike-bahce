// src/lib/validations.ts
import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(3, "Ad soyad en az 3 karakter olmalıdır."),
  email: z.string().email("Geçerli bir e-posta adresi girin."),
  password: z.string().min(6, "Şifre en az 6 karakter olmalıdır."),
});

export const loginSchema = z.object({
  email: z.string().email("Geçerli bir e-posta adresi girin."),
  password: z.string().min(1, "Şifre boş bırakılamaz."),
});

export const checkoutSchema = z.object({
  harvestDate: z.string().min(1, "Hasat günü seçilmelidir."),
  customer: z.object({
    fullName: z.string().min(3, "Ad soyad zorunludur."),
    email: z.string().email("Geçerli e-posta girin."),
    phone: z.string().min(10, "Geçerli bir telefon numarası girin."),
    city: z.string().min(2, "İl bilgisi zorunludur."),
    district: z.string().min(2, "İlçe bilgisi zorunludur."),
    address: z.string().min(10, "Açık adres en az 10 karakter olmalıdır."),
  }),
  items: z
    .array(
      z.object({
        variantId: z.string().optional(),
        name: z.string(),
        weightLabel: z.string(),
        price: z.number().positive(),
        quantity: z.number().int().positive(),
      })
    )
    .min(1, "Sepetinizde en az 1 ürün olmalıdır."),
});