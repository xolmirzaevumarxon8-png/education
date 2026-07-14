const { z } = require('zod');

const registerSchema = z.object({
  firstName: z.string().min(2, "Ism kamida 2 harfdan iborat bo'lishi kerak"),
  lastName: z.string().min(2, "Familiya kamida 2 harfdan iborat bo'lishi kerak"),
  phone: z.string().min(9, "Telefon raqami noto'g'ri"),
  email: z.string().email("Noto'g'ri elektron pochta manzili").optional(),
  password: z.string().min(6, "Parol kamida 6 belgidan iborat bo'lishi kerak"),
  role: z.enum(['ADMIN', 'MANAGER', 'TEACHER', 'PARENT', 'STUDENT']).optional(),
});

const loginSchema = z.object({
  phone: z.string().min(9, "Telefon raqami kiritilishi shart"),
  password: z.string().min(6, "Parol kiritilishi shart"),
});

module.exports = {
  registerSchema,
  loginSchema,
};
