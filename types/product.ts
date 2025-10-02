export interface ProductDetail {
	id: string
	name: string
	brand: string
	price: number
	salePrice: number
	discount: number
	store: string
	storeColor: string
	expiryDate?: string
	location: {
		address: string
		distance: number // in km
	}
	inStock: boolean
}

export interface ProductCategory {
	id: string
	name: string
	emoji: string
	isEssential: boolean
	products: ProductDetail[]
}

export interface Product {
	id: string
	name: string
	emoji: string
	isEssential: boolean
	subProducts: ProductDetail[]
}