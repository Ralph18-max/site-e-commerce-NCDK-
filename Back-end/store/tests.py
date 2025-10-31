from django.test import TestCase
from django.urls import reverse
from rest_framework.test import APITestCase, APIClient
from rest_framework import status
from .models import User, Categorie, Produit, Panier, Commande
from decimal import Decimal

class UserTests(APITestCase):
    """Tests pour l'inscription et la connexion"""
    
    def test_register_visiteur(self):
        """Test d'inscription d'un visiteur"""
        url = reverse('register')
        data = {
            'username': 'visiteur_test',
            'email': 'visiteur@test.com',
            'password': 'testpass123',
            'user_type': 'visiteur'
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertTrue(User.objects.filter(username='visiteur_test').exists())
    
    def test_register_vendeur(self):
        """Test d'inscription d'un vendeur"""
        url = reverse('register')
        data = {
            'username': 'vendeur_test',
            'email': 'vendeur@test.com',
            'password': 'testpass123',
            'user_type': 'vendeur'
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        user = User.objects.get(username='vendeur_test')
        self.assertEqual(user.user_type, 'vendeur')
    
    def test_login_success(self):
        """Test de connexion réussie"""
        # Crée un utilisateur
        User.objects.create_user(
            username='testuser',
            password='testpass123',
            email='test@test.com'
        )
        
        # Tente de se connecter
        url = reverse('token_obtain_pair')
        data = {
            'username': 'testuser',
            'password': 'testpass123'
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertIn('access', response.data)
        self.assertIn('user_type', response.data)
    
    def test_login_wrong_password(self):
        """Test de connexion avec mauvais mot de passe"""
        User.objects.create_user(
            username='testuser',
            password='testpass123'
        )
        
        url = reverse('token_obtain_pair')
        data = {
            'username': 'testuser',
            'password': 'wrongpassword'
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)


class ProduitTests(APITestCase):
    """Tests pour les produits"""
    
    def setUp(self):
        """Préparation des données de test"""
        # Crée un vendeur
        self.vendeur = User.objects.create_user(
            username='vendeur',
            password='testpass123',
            user_type='vendeur'
        )
        
        # Crée une catégorie
        self.categorie = Categorie.objects.create(
            nom='Électronique',
            description='Produits électroniques'
        )
        
        # Authentifie le vendeur
        url = reverse('token_obtain_pair')
        response = self.client.post(url, {
            'username': 'vendeur',
            'password': 'testpass123'
        }, format='json')
        self.token = response.data['access']
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {self.token}')
    
    def test_create_produit(self):
        """Test de création d'un produit par un vendeur"""
        url = '/api/produits/'
        data = {
            'nom': 'iPhone 15',
            'description': 'Dernier iPhone',
            'prix': '999.99',
            'marque': 'Apple',
            'stock': 10,
            'categorie': self.categorie.id
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Produit.objects.count(), 1)
        produit = Produit.objects.first()
        self.assertEqual(produit.vendeur, self.vendeur)
    
    def test_list_produits(self):
        """Test de listing des produits (accessible sans authentification)"""
        # Crée quelques produits
        Produit.objects.create(
            nom='iPhone 15',
            description='Test',
            prix=Decimal('999.99'),
            marque='Apple',
            stock=10,
            categorie=self.categorie,
            vendeur=self.vendeur
        )
        
        # Liste sans authentification
        self.client.credentials()  # Retire l'authentification
        url = '/api/produits/'
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
    
    def test_mes_produits(self):
        """Test de récupération des produits du vendeur"""
        # Crée des produits
        Produit.objects.create(
            nom='iPhone 15',
            description='Test',
            prix=Decimal('999.99'),
            marque='Apple',
            stock=10,
            categorie=self.categorie,
            vendeur=self.vendeur
        )
        
        url = '/api/produits/mes_produits/'
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)


class PanierTests(APITestCase):
    """Tests pour le panier"""
    
    def setUp(self):
        """Préparation des données"""
        # Crée un visiteur
        self.visiteur = User.objects.create_user(
            username='visiteur',
            password='testpass123',
            user_type='visiteur'
        )
        
        # Crée un vendeur et un produit
        vendeur = User.objects.create_user(
            username='vendeur',
            password='testpass123',
            user_type='vendeur'
        )
        
        categorie = Categorie.objects.create(nom='Test')
        
        self.produit = Produit.objects.create(
            nom='iPhone 15',
            description='Test',
            prix=Decimal('999.99'),
            marque='Apple',
            stock=10,
            categorie=categorie,
            vendeur=vendeur
        )
        
        # Authentifie le visiteur
        url = reverse('token_obtain_pair')
        response = self.client.post(url, {
            'username': 'visiteur',
            'password': 'testpass123'
        }, format='json')
        self.token = response.data['access']
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {self.token}')
    
    def test_add_to_cart(self):
        """Test d'ajout au panier"""
        url = '/api/panier/'
        data = {
            'produit': self.produit.id,
            'quantite': 2
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Panier.objects.count(), 1)
    
    def test_view_cart(self):
        """Test de visualisation du panier"""
        # Ajoute un produit au panier
        Panier.objects.create(
            utilisateur=self.visiteur,
            produit=self.produit,
            quantite=2
        )
        
        url = '/api/panier/'
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)
    
    def test_clear_cart(self):
        """Test de vidage du panier"""
        # Ajoute un produit
        Panier.objects.create(
            utilisateur=self.visiteur,
            produit=self.produit,
            quantite=2
        )
        
        url = '/api/panier/vider/'
        response = self.client.delete(url)
        self.assertEqual(response.status_code, status.HTTP_204_NO_CONTENT)
        self.assertEqual(Panier.objects.count(), 0)


class CommandeTests(APITestCase):
    """Tests pour les commandes"""
    
    def setUp(self):
        """Préparation"""
        self.visiteur = User.objects.create_user(
            username='visiteur',
            password='testpass123',
            user_type='visiteur'
        )
        
        vendeur = User.objects.create_user(
            username='vendeur',
            password='testpass123',
            user_type='vendeur'
        )
        
        categorie = Categorie.objects.create(nom='Test')
        
        self.produit = Produit.objects.create(
            nom='iPhone 15',
            description='Test',
            prix=Decimal('999.99'),
            marque='Apple',
            stock=10,
            categorie=categorie,
            vendeur=vendeur
        )
        
        # Ajoute au panier
        Panier.objects.create(
            utilisateur=self.visiteur,
            produit=self.produit,
            quantite=2
        )
        
        # Authentifie
        url = reverse('token_obtain_pair')
        response = self.client.post(url, {
            'username': 'visiteur',
            'password': 'testpass123'
        }, format='json')
        self.token = response.data['access']
        self.client.credentials(HTTP_AUTHORIZATION=f'Bearer {self.token}')
    
    def test_create_order_from_cart(self):
        """Test de création de commande depuis le panier"""
        url = '/api/commandes/creer_depuis_panier/'
        data = {
            'adresse_livraison': '123 Rue Test, Paris'
        }
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Commande.objects.count(), 1)
        # Vérifie que le panier est vidé
        self.assertEqual(Panier.objects.count(), 0)
    
    def test_view_orders(self):
        """Test de visualisation des commandes"""
        # Crée une commande
        commande = Commande.objects.create(
            utilisateur=self.visiteur,
            total=Decimal('1999.98'),
            adresse_livraison='Test'
        )
        
        url = '/api/commandes/'
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 1)


class CategorieTests(APITestCase):
    """Tests pour les catégories"""
    
    def test_list_categories(self):
        """Test de listing des catégories (accessible sans auth)"""
        Categorie.objects.create(nom='Électronique')
        Categorie.objects.create(nom='Vêtements')
        
        url = '/api/categories/'
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)
        self.assertEqual(len(response.data), 2)