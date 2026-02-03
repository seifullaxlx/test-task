import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from shop.models import Product

products = [
    {
        "name": "Laptop Pro",
        "description": "High performance laptop",
        "price": 1299.99,
        "category": "Electronics",
        "image": "https://via.placeholder.com/300"
    },
    {
        "name": "Smartphone X",
        "description": "Latest smartphone",
        "price": 899.99,
        "category": "Electronics",
        "image": "https://via.placeholder.com/300"
    },
    {
        "name": "Headphones",
        "description": "Noise cancelling",
        "price": 199.99,
        "category": "Electronics",
        "image": "https://via.placeholder.com/300"
    },
    {
        "name": "Coffee Maker",
        "description": "Best coffee",
        "price": 49.99,
        "category": "Home",
        "image": "https://via.placeholder.com/300"
    }
]

for p in products:
    Product.objects.get_or_create(name=p['name'], defaults=p)
    print(f"Created {p['name']}")
