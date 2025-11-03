from rest_framework import serializers
from .models import User, Categorie, Produit, Etiquette, Panier, Commande, CommandeProduit
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer


class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password', 'user_type', 'phone']
    
    def create(self, validated_data):
        user = User.objects.create_user(**validated_data)
        return user


class CategorieSerializer(serializers.ModelSerializer):
    class Meta:
        model = Categorie
        fields = '__all__'


class EtiquetteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Etiquette
        fields = ['id', 'nom']


class ProduitSerializer(serializers.ModelSerializer):
    vendeur_nom = serializers.CharField(source='vendeur.username', read_only=True)
    categorie_nom = serializers.CharField(source='categorie.nom', read_only=True)
    etiquettes = EtiquetteSerializer(many=True, read_only=True)
    
    class Meta:
        model = Produit
        fields = '__all__'
        read_only_fields = ['vendeur']


class PanierSerializer(serializers.ModelSerializer):
    produit_details = ProduitSerializer(source='produit', read_only=True)
    
    class Meta:
        model = Panier
        fields = '__all__'
        read_only_fields = ['utilisateur']


class CommandeProduitSerializer(serializers.ModelSerializer):
    produit_nom = serializers.CharField(source='produit.nom', read_only=True)
    
    class Meta:
        model = CommandeProduit
        fields = '__all__'
        read_only_fields = ['vendeur']


class CommandeSerializer(serializers.ModelSerializer):
    produits = CommandeProduitSerializer(many=True, read_only=True)
    
    class Meta:
        model = Commande
        fields = '__all__'
        read_only_fields = ['utilisateur', 'date_commande']


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        # Tu peux aussi inclure des infos dans le token si tu veux
        token['user_type'] = user.user_type
        token['username'] = user.username
        return token

    def validate(self, attrs):
        data = super().validate(attrs)
        # 👇 on ajoute ici les infos renvoyées à React lors du login
        data['user_type'] = self.user.user_type
        data['username'] = self.user.username
        return data

