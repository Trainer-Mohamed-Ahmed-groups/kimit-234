// Export default
export default function sayHello(name) {
    console.log('Hello ' + name);
}

var x = 5,
    y = 15;

// Named export
export { x, y };
