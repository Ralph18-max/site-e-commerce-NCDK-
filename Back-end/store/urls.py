from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

router = DefaultRouter()
router.register('produits', views.ProduitViewSet)
router.register('categories', views.CategorieViewSet)
router.register('panier', views.PanierViewSet, basename='panier')
router.register('commandes', views.CommandeViewSet, basename='commande')

urlpatterns = [
    path('', include(router.urls)),
    path('register/', views.register, name='register'),
    path('token/', views.CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),  # ← PAS CustomTokenRefreshView !
]