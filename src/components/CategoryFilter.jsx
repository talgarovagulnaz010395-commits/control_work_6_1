import { Select } from "antd";
import useProductStore  from "../store/useProductStore";

const { Option } = Select;

const CategoryFilter = ({ onChange }) => {
    const { categories } = useProductStore();

    return (
        <Select
            defaultValue="all"
            style={{ width: 200, marginBottom: 20 }}
            onChange={onChange}
        >
            <Option value="all">Все категории</Option>

            {categories.map((cat) => (
                <Option key={cat.id} value={cat.id}>
                    {cat.title}
                </Option>
            ))}
        </Select>
    );
};

export default CategoryFilter;
