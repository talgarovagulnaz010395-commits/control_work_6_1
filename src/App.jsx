import { useState } from "react";
import { Select } from "antd";
import ProductList from "./components/ProductList";

const { Option } = Select;

function App() {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");

    return (
        <div style={{ padding: 20 }}>
            <h2>Каталог товаров</h2>

            <Select
                value={category}
                onChange={setCategory}
                style={{ width: 200, marginBottom: 15 }}>
                <Option value="all">Все категории</Option>
                <Option value={1}>Электроника</Option>
                <Option value={2}>Одежда</Option>
                <Option value={3}>Книги</Option>
                <Option value={4}>Обувь</Option>
                <Option value={5}>Аксессуары</Option>
                <Option value={6}>Игрушки</Option>
                <Option value={7}>Косметика</Option>
                <Option value={8}>Мебель</Option>
            </Select>
            <ProductList
                search={search}
                setSearch={setSearch}
                category={category}
            />
        </div>
    );
}

export default App;
