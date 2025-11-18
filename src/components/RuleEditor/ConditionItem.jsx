import { Select, Input, Space, Button } from "antd";

const factOptions = [
    { label: "年龄 age", value: "age" },
    { label: "金额 amount", value: "amount" },
    { label: "等级 level", value: "level" }
];

const operatorOptions = [
    { label: "等于", value: "equal" },
    { label: "不等于", value: "notEqual" },
    { label: "大于", value: "greaterThan" },
    { label: "小于", value: "lessThan" },
    { label: "包含", value: "contains" }
];

export default function ConditionItem({ node, onChange, onDelete }) {
    const update = (key, value) => {
        onChange({ ...node, [key]: value });
    };

    return (
        <Space align="baseline">
            <Select
                style={{ width: 140 }}
                placeholder="字段"
                value={node.fact}
                onChange={(v) => update("fact", v)}
                options={factOptions}
            />

            <Select
                style={{ width: 140 }}
                placeholder="操作符"
                value={node.operator}
                onChange={(v) => update("operator", v)}
                options={operatorOptions}
            />

            <Input
                style={{ width: 140 }}
                placeholder="值"
                value={node.value}
                onChange={(e) => update("value", e.target.value)}
            />

            <Button danger type="link" onClick={onDelete}>
                删除
            </Button>
        </Space>
    );
}
