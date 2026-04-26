const fs = require('fs');
const path = require('path');

function formatPrimitive(value) {
	if (value === null) return 'null';
	if (typeof value === 'string') return `"${value}"`;
	return String(value);
}

function printJsonTree(value, key = 'root', indent = 0) {
	const space = '  '.repeat(indent);

	if (Array.isArray(value)) {
		console.log(`${space}${key}: [`);

		value.forEach((item, index) => {
			if (item !== null && typeof item === 'object') {
				printJsonTree(item, `[${index}]`, indent + 1);
			} else {
				console.log(`${'  '.repeat(indent + 1)}[${index}]: ${formatPrimitive(item)}`);
			}
		});

		console.log(`${space}]`);
		return;
	}

	if (value !== null && typeof value === 'object') {
		console.log(`${space}${key}: {`);

		Object.entries(value).forEach(([childKey, childValue]) => {
			if (childValue !== null && typeof childValue === 'object') {
				printJsonTree(childValue, childKey, indent + 1);
			} else {
				console.log(`${'  '.repeat(indent + 1)}${childKey}: ${formatPrimitive(childValue)}`);
			}
		});

		console.log(`${space}}`);
		return;
	}

	console.log(`${space}${key}: ${formatPrimitive(value)}`);
}

function main() {
	const dataPath = path.join(__dirname, 'data.json');
	const raw = fs.readFileSync(dataPath, 'utf-8');
	const data = JSON.parse(raw);

	printJsonTree(data);
}

main();
