export interface ProductVariant { id: string; size: string; color: string; stock: number; }
export interface ProductItem { id: string; slug: string; name: string; brandName: string; price: number; oldPrice?: number; discountRate?: number; images: string[]; description?: string; variants?: ProductVariant[]; }
