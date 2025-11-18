import RuleEditor from './components/RuleEditor/RuleEditor.jsx';

export default function Page() {
    const handleRuleChange = (rule) => {
        console.log('规则 JSON:', rule);
    };

    return (
        <div style={{ padding: 24 }}>
            <RuleEditor onChange={handleRuleChange} />
        </div>
    );
}
