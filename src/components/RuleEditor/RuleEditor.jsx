import {useState} from "react";
import {Card, Divider, Input} from "antd";
import ConditionGroup from "./ConditionGroup";

export default function RuleEditor({onChange}) {
    const [eventType, setEventType] = useState("rule-trigger");

    const [root, setRoot] = useState({
        type: "group",
        logic: "all",
        children: []
    });

    const buildJSON = (node) => {
        if (node.type === "condition") {
            return {
                fact: node.fact,
                operator: node.operator,
                value: isNaN(Number(node.value)) ? node.value : Number(node.value)
            };
        }

        return {
            [node.logic]: node.children.map(buildJSON)
        };
    };

    const ruleJSON = {
        conditions: buildJSON(root),
        event: {type: eventType}
    };

    onChange && onChange(ruleJSON);

    return (
        <Card title="规则编辑器（支持嵌套）">
            <ConditionGroup node={root} onChange={setRoot}/>

            <Divider/>

            <Input
                value={eventType}
                onChange={(e) => setEventType(e.target.value)}
                placeholder="事件类型"
            />

            <Divider/>

            <Card title="规则 JSON" size="small">
        <pre style={{whiteSpace: "pre-wrap", fontSize: 12}}>
          {JSON.stringify(ruleJSON, null, 2)}
        </pre>
            </Card>
        </Card>
    );
}
