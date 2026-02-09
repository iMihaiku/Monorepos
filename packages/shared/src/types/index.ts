// Types e interfaces compartidos
// Ejemplo: User, Product, etc.

export interface User {
	id: string;
	email: string;
	name: string;
}

export interface ApiResponse<T> {
	success: boolean;
	data?: T;
	error?: string;
}
