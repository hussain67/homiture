import { render, screen } from "@testing-library/react";
import { useParams } from "react-router-dom";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import SingleProduct from "../SingleProduct";
import SelectProduct from "../SelectProduct";
import { useSingleProduct } from "../useSingleProduct";

vi.mock("react-router-dom", async () => {
	const actual = await vi.importActual("react-router-dom");
	return {
		...actual,
		useParams: vi.fn()
	};
});
vi.mock("../useSingleProduct");
vi.mock("@/components/Spinner", () => ({
	default: () => <div>Loading...</div>
}));
vi.mock("../SelectProduct", () => ({
	default: vi.fn(({ productInfo }: { productInfo: { title: string } }) => <div>Product: {productInfo.title}</div>)
}));
const mockedUseSingleProducts = vi.mocked(useSingleProduct);
const mockedUseParams = vi.mocked(useParams);

describe("SingleProduct - unit test", () => {
	beforeEach(() => {
		mockedUseParams.mockReturnValue({ productId: "123" });
		vi.mocked(SelectProduct).mockClear();
	});
	it("renders Spinner while loading", () => {
		mockedUseSingleProducts.mockReturnValue({
			isLoading: true,
			error: null,
			productData: undefined
		});
		render(<SingleProduct />);

		expect(screen.getByText("Loading...")).toBeInTheDocument();
	});

	it("renders error message when request fails", () => {
		mockedUseSingleProducts.mockReturnValue({
			isLoading: false,
			error: new Error("Product could not be loaded"),
			productData: undefined
		});

		render(
			<MemoryRouter initialEntries={["/products/123"]}>
				<Routes>
					<Route
						path="/products/:productId"
						element={<SingleProduct />}
					/>
				</Routes>
			</MemoryRouter>
		);

		expect(screen.getByText("Product could not be loaded")).toBeInTheDocument();
	});
	it("does not render SelectProduct when product data is unavailable", () => {
		mockedUseSingleProducts.mockReturnValue({
			isLoading: false,
			error: null,
			productData: undefined
		});

		render(<SingleProduct />);

		expect(SelectProduct).not.toHaveBeenCalled();
	});

	

	it("renders SelectProduct when data is available", () => {
		mockedUseSingleProducts.mockReturnValue({
			isLoading: false,
			error: null,

			productData: {
				id: "12",
				attributes: {
					title: "Modern Chair",
					company: "Ikea",
					description: "",
					featured: false,
					createdAt: "",
					updatedAt: "",
					publishedAt: "",
					category: "",
					image: "",
					price: "199",
					shipping: true,
					colors: []
				}
			}
		});

		render(<SingleProduct />);

		expect(screen.getByText("Product: Modern Chair")).toBeInTheDocument();
		expect(vi.mocked(SelectProduct).mock.calls[0][0]).toEqual({
			productInfo: {
				title: "Modern Chair",
				company: "Ikea",
				description: "",
				featured: false,
				createdAt: "",
				updatedAt: "",
				publishedAt: "",
				category: "",
				image: "",
				price: "199",
				shipping: true,
				colors: []
			},
			productId: "123"
		});
	});
});
