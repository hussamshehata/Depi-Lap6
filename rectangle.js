// Constructor Function
function Rectangle(width, height) {
    this.width = width;
    this.height = height;
}

// Instance method on the prototype
Rectangle.prototype.getArea = function() {
    return this.width * this.height;
};

// Static method to check if a rectangle is a square
Rectangle.isSquare = function(rect) {
    return rect.width === rect.height;
};

// Example usage
const rect1 = new Rectangle(10, 20);
console.log(`Area of rect1: ${rect1.getArea()}`);
const rect2 = new Rectangle(15, 15);
console.log(`Is rect2 a square? ${Rectangle.isSquare(rect2)}`);