import { Input } from "antd";
import  useProductStore  from "../store/useProductStore";

function ProductList({ search, setSearch, category }) {
    const { products } = useProductStore();

    const filteredProducts = products.filter((item) => {
        const byName = item.title
            .toLowerCase()
            .includes(search.toLowerCase());

        const byCategory =
            category === "all" || item.categoryId === category;

        return byName && byCategory;
    });

    return (
        <div style={{ maxWidth: 400 }}>
            <Input
                placeholder="Введите продукт"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ marginBottom: 15 }}
            />

            {filteredProducts.map((item) => (
                <div
                    key={item.id}
                    style={{
                        border: "1px solid #ddd",
                        padding: 10,
                        marginBottom: 10,
                    }}
                >
                    <p><b>{item.title}</b></p>
                    <p>Цена: {item.price}</p>
                </div>
            ))}
        </div>
    );
}

export default ProductList;
