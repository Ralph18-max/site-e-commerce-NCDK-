from django.contrib import admin
from .models import User, Categorie, Produit, Etiquette, Panier, Commande, CommandeProduit

@admin.register(User)
class UserAdmin(admin.ModelAdmin):
    list_display = ['username', 'email', 'user_type']
    list_filter = ['user_type']

@admin.register(Categorie)
class CategorieAdmin(admin.ModelAdmin):
    list_display = ['nom', 'description']

@admin.register(Produit)
class ProduitAdmin(admin.ModelAdmin):
    list_display = ['nom', 'prix', 'marque', 'stock', 'vendeur', 'created_at']
    list_filter = ['categorie', 'vendeur']
    search_fields = ['nom', 'marque']

@admin.register(Etiquette)
class EtiquetteAdmin(admin.ModelAdmin):
    list_display = ['nom']

@admin.register(Panier)
class PanierAdmin(admin.ModelAdmin):
    list_display = ['utilisateur', 'produit', 'quantite', 'date_ajout']

@admin.register(Commande)
class CommandeAdmin(admin.ModelAdmin):
    list_display = ['id', 'utilisateur', 'total', 'status', 'date_commande']
    list_filter = ['status']

@admin.register(CommandeProduit)
class CommandeProduitAdmin(admin.ModelAdmin):
    list_display = ['commande', 'produit', 'quantite', 'prix_unitaire']