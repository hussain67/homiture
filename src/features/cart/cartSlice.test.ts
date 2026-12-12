import { describe, it, expect, beforeEach } from "vitest";
import cartReducer, { addItem, editItem, deleteItem, clearCart, cartInitialState } from "./cartSlice";
import type { CartItem, CartState } from "@/types/cartTypes";

function createCartItem(overrides: Partial<CartItem> = {}): CartItem {
	return {
		cartId: "1",
		productId: "1",
		image: "product.png",
		title: "Product",
		price: "100",
		amount: 1,
		productColor: "black",
		company: "Company",
		...overrides
	};
}

describe("cartSlice", () => {
	let initialState: CartState;

	beforeEach(() => {
		initialState = { ...cartInitialState };
	});

	describe("addItem", () => {
		it("should add a new item to the cart", () => {
			const newItem = createCartItem();
			const state = cartReducer(initialState, addItem(newItem));

			expect(state.cartItems).toHaveLength(1);
			expect(state.numItemsInCart).toBe(1);
			expect(state.cartTotal).toBe(100);
		});

		it("should increase amount if item already exists", () => {
			const item = createCartItem();
			let state = cartReducer(initialState, addItem(item));
			state = cartReducer(state, addItem({ ...item, amount: 2 }));

			expect(state.cartItems).toHaveLength(1);
			expect(state.cartItems[0].amount).toBe(3);
			expect(state.numItemsInCart).toBe(3);
			expect(state.cartTotal).toBe(300);
		});
	});

	describe("editItem", () => {
		it("should update item amount", () => {
			const item = createCartItem({ amount: 2 });
			let state = cartReducer(initialState, addItem(item));
			state = cartReducer(state, editItem({ cartId: "1", amount: 5 }));

			expect(state.cartItems[0].amount).toBe(5);
			expect(state.numItemsInCart).toBe(5);
			expect(state.cartTotal).toBe(500);
		});
	});

	describe("deleteItem", () => {
		it("should remove item from cart", () => {
			const item = createCartItem({ amount: 2 });
			let state = cartReducer(initialState, addItem(item));
			state = cartReducer(state, deleteItem({ cartId: "1" }));

			expect(state.cartItems).toHaveLength(0);
			expect(state.numItemsInCart).toBe(0);
			expect(state.cartTotal).toBe(0);
		});
	});

	describe("clearCart", () => {
		it("should reset cart to initial state", () => {
			const item = createCartItem();
			let state = cartReducer(initialState, addItem(item));
			state = cartReducer(state, clearCart());

			expect(state).toEqual(cartInitialState);
		});
	});

	describe("tax and orderTotal calculation", () => {
		it("should calculate tax and orderTotal correctly", () => {
			const item = createCartItem();
			const state = cartReducer(initialState, addItem(item));

			expect(state.tax).toBe(10);
			expect(state.orderTotal).toBe(610);
		});
	});
});
