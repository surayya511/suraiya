from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return "SURAIYA Fashion Store Backend is Running!"


@app.route("/api/products")
def products():

    products = [
        {
            "id": 1,
            "name": "Elegant Dress",
            "category": "women",
            "price": 5999,
            "label": "NEW",
            "image": "images/product1.jpg",
            "description": "A stylish and elegant dress designed for a modern and confident look."
        },
        {
            "id": 2,
            "name": "Midnight Fashion Set",
            "category": "women",
            "price": 6499,
            "label": "TRENDING",
            "image": "images/product2.jpg",
            "description": "A sophisticated fashion set combining comfort, elegance and modern style."
        },
        {
            "id": 3,
            "name": "Classic Outfit",
            "category": "men",
            "price": 6499,
            "label": "NEW",
            "image": "images/product3.jpg",
            "description": "A timeless men's outfit created for a clean and sophisticated appearance."
        },
        {
            "id": 4,
            "name": "Luxury Jacket",
            "category": "men",
            "price": 8999,
            "label": "PREMIUM",
            "image": "images/product4.jpg",
            "description": "A premium jacket designed to add a bold and luxurious touch to your wardrobe."
        },
        {
            "id": 5,
            "name": "Premium Sneakers",
            "category": "shoes",
            "price": 7999,
            "label": "NEW",
            "image": "images/product5.jpg",
            "description": "Modern sneakers designed for everyday comfort and contemporary street style."
        },
        {
            "id": 6,
            "name": "Urban Heels",
            "category": "shoes",
            "price": 6999,
            "label": "TRENDING",
            "image": "images/product6.jpg",
            "description": "Elegant heels combining a modern silhouette with a confident fashion statement."
        },
        {
            "id": 7,
            "name": "Signature Blazer",
            "category": "women",
            "price": 7499,
            "label": "PREMIUM",
            "image": "images/product7.jpg",
            "description": "A refined blazer that brings a polished and sophisticated finish to your outfit."
        },
        {
            "id": 8,
            "name": "Modern Streetwear",
            "category": "men",
            "price": 5499,
            "label": "NEW",
            "image": "images/product8.jpg",
            "description": "Contemporary streetwear designed for a relaxed, stylish and confident look."
        }
    ]

    return jsonify(products)


if __name__ == "__main__":
    app.run(debug=True)