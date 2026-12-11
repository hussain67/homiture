import { configureStore } from "@reduxjs/toolkit";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import cartReducer from "@/features/cart/cartSlice";
import SingleProduct from "../SingleProduct";
import { useSingleProduct } from "../useSingleProduct";

vi.mock("../useSingleProduct", () => ({
	useSingleProduct: vi.fn()
}));

const mockedUseSingleProduct = vi.mocked(useSingleProduct);

describe("SingleProduct add-to-cart integration", () => {
	beforeEach(() => {
		mockedUseSingleProduct.mockReturnValue({
			isLoading: false,
			error: null,
			productData: {
				id: "123",
				attributes: {
					title: "Test chair",
					company: "Test company",
					description: "A comfortable chair",
					featured: false,
					createdAt: "2026-01-01",
					updatedAt: "2026-01-01",
					publishedAt: "2026-01-01",
					category: "chairs",
					image: "chair.jpg",
					price: "9900",
					shipping: false,
					colors: ["black", "blue"]
				}
			}
		});
	});

	it("adds the selected product and quantity to the cart", async () => {
		const user = userEvent.setup();
		const store = configureStore({ reducer: { cartState: cartReducer } });

		render(
			<Provider store={store}>
				<MemoryRouter initialEntries={["/products/123"]}>
					<Routes>
						<Route path="/products/:productId" element={<SingleProduct />} />
					</Routes>
				</MemoryRouter>
			</Provider>
		);

		await user.selectOptions(screen.getByRole("combobox"), "3");
		await user.click(screen.getByRole("button", { name: "Add Product" }));

		expect(screen.getByText("Item added")).toBeInTheDocument();
		expect(store.getState().cartState.cartItems).toEqual([
			expect.objectContaining({
				cartId: "123black",
				productId: "123",
				title: "Test chair",
				amount: 3,
				productColor: "black",
				price: "9900"
			})
		]);
		expect(store.getState().cartState.numItemsInCart).toBe(3);
	});
});
