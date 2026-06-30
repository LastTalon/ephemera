export type Hello = (name: string) => string;

export function makeHello(name: string) {
	return `Hello from ${name}!`;
}
