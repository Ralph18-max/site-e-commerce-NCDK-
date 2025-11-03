
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from django.http import JsonResponse


def home(request):
    return JsonResponse({
        'message': ' API E-commerce NCDK - Backend Django fonctionne !',
        'endpoints': {
            'admin': '/admin/',
            'produits': '/api/produits/',
            'categories': '/api/categories/',
            'panier': '/api/panier/',
            'commandes': '/api/commandes/',
            'inscription': '/api/register/',
            'connexion': '/api/token/',
        }
    })

urlpatterns = [
    path('', home),  # ← Page d'accueil
    path('admin/', admin.site.urls),
    path('api/', include('store.urls')),
]+ static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

# Sert les fichiers média en développement
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)