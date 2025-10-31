from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action, api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.db.models import Sum, F
from .models import User, Categorie, Produit, Etiquette, Panier, Commande, CommandeProduit
from .serializers import (
    UserSerializer, CategorieSerializer, ProduitSerializer, 
    EtiquetteSerializer, PanierSerializer, CommandeSerializer
)
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        # Ajoute le user_type au token
        data['user_type'] = self.user.user_type
        data['username'] = self.user.username
        return data

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer


class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer 
# Inscription
@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = UserSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class ProduitViewSet(viewsets.ModelViewSet):
    queryset = Produit.objects.all()
    serializer_class = ProduitSerializer
    
    def get_permissions(self):
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAuthenticated()]
        return [AllowAny()]
    
    def perform_create(self, serializer):
        serializer.save(vendeur=self.request.user)
    
    @action(detail=False, methods=['get'])
    def mes_produits(self, request):
        produits = Produit.objects.filter(vendeur=request.user)
        serializer = self.get_serializer(produits, many=True)
        return Response(serializer.data)


class CategorieViewSet(viewsets.ModelViewSet):
    queryset = Categorie.objects.all()
    serializer_class = CategorieSerializer
    permission_classes = [AllowAny]


class PanierViewSet(viewsets.ModelViewSet):
    serializer_class = PanierSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Panier.objects.filter(utilisateur=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(utilisateur=self.request.user)
    
    @action(detail=False, methods=['delete'])
    def vider(self, request):
        Panier.objects.filter(utilisateur=request.user).delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class CommandeViewSet(viewsets.ModelViewSet):
    serializer_class = CommandeSerializer
    permission_classes = [IsAuthenticated]
    
    def get_queryset(self):
        return Commande.objects.filter(utilisateur=self.request.user)
    
    @action(detail=False, methods=['post'])
    def creer_depuis_panier(self, request):
        panier_items = Panier.objects.filter(utilisateur=request.user)
        
        if not panier_items.exists():
            return Response(
                {'error': 'Panier vide'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Calcule le total
        total = sum(item.produit.prix * item.quantite for item in panier_items)
        
        # Crée la commande
        commande = Commande.objects.create(
            utilisateur=request.user,
            total=total,
            adresse_livraison=request.data.get('adresse_livraison', '')
        )
        
        # Crée les produits de la commande
        for item in panier_items:
            CommandeProduit.objects.create(
                commande=commande,
                produit=item.produit,
                quantite=item.quantite,
                prix_unitaire=item.produit.prix
            )
        
        # Vide le panier
        panier_items.delete()
        
        serializer = self.get_serializer(commande)
        return Response(serializer.data, status=status.HTTP_201_CREATED)
    
   