import { screen } from "@testing-library/react";
import { Route, Routes } from "react-router-dom";
import renderWithProviders from "@/__tests__/Test-utils";
import SingleProduct from "../SingleProduct";

describe("SingleProduct integration", () => {
	it("loads product data from the API and displays the product details", async () => {
		renderWithProviders(
			<Routes>
				<Route path="/products/:productId" element={<SingleProduct />} />
			</Routes>,
			{ route: "/products/123" }
		);

		expect(await screen.findByRole("heading", { name: "Modern Chair" })).toBeInTheDocument();
		expect(screen.getByText("Ikea")).toBeInTheDocument();
		expect(screen.getByText("A comfortable modern chair")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Add Product" })).toBeInTheDocument();
	});
});