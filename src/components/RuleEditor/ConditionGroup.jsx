import { Card, Button, Select, Space } from "antd";
import ConditionItem from "./ConditionItem";

export default function ConditionGroup({ node, onChange, onDelete }) {
    const update = (newNode) => onChange(newNode);

    const setLogic = (logic) => {
        update({ ...node, logic });
    };

    const addCondition = () => {
        update({
            ...node,
            children: [
                ...node.children,
                { type: "condition", fact: null, operator: null, value: "" }
            ]
        });
    };

    const addGroup = () => {
        update({
            ...node,
            children: [
                ...node.children,
                { type: "group", logic: "all", children: [] }
            ]
        });
    };

    const updateChild = (index, newChild) => {
        const next = [...node.children];
        next[index] = newChild;
        update({ ...node, children: next });
    };

    const deleteChild = (index) => {
        const next = [...node.children];
        next.splice(index, 1);
        update({ ...node, children: next });
    };

    return (
        <Card
            size="small"
            style={{ background: "#fafafa", border: "1px solid #ddd", marginBottom: 16 }}
            title={
                <Space>
                    <span>逻辑</span>
                    <Select
                        value={node.logic}
                        onChange={setLogic}
                        options={[
                            { label: "所有条件满足 (AND)", value: "all" },
                            { label: "任意条件满足 (OR)", value: "any" }
                        ]}
                        style={{ width: 180 }}
                    />
                </Space>
            }
            extra={
                onDelete && (
                    <Button danger type="link" onClick={onDelete}>
                        删除
                    </Button>
                )
            }
        >
            <Space direction="vertical" style={{ width: "100%" }}>
                {node.children.map((child, i) =>
                    child.type === "group" ? (
                        <ConditionGroup
                            key={i}
                            node={child}
                            onChange={(v) => updateChild(i, v)}
                            onDelete={() => deleteChild(i)}
                        />
                    ) : (
                        <ConditionItem
                            key={i}
                            node={child}
                            onChange={(v) => updateChild(i, v)}
                            onDelete={() => deleteChild(i)}
                        />
                    )
                )}

                <Space>
                    <Button onClick={addCondition}>+ 添加条件</Button>
                    <Button onClick={addGroup}>+ 添加嵌套组</Button>
                </Space>
            </Space>
        </Card>
    );
}
