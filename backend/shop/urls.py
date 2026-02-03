from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProductViewSet, CartView, CartItemView

router = DefaultRouter()
router.register(r'products', ProductViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('cart/', CartView.as_view(), name='cart-list'),
    path('cart/<int:item_id>/', CartItemView.as_view(), name='cart-detail'),
]
