# GatExpress - نظام إدارة اللوجستيك 🚚

## 📊 **الحالة الحالية: 50% مكتمل**

### ✅ **ما تم إنجازه اليوم:**

#### 🔧 **البنية التحتية الأساسية**
- ✅ مكونات UI مكتملة (ErrorBoundary, ThemeProvider)
- ✅ القواميس لجميع اللغات (ar, en, fr, es)
- ✅ APIs أساسية تعمل (التسجيل، التتبع)
- ✅ نظام التوجيه والحماية

#### 🎨 **الواجهات المكتملة**
- ✅ الصفحة الرئيسية (تتبع، خدمات، عروض الأسعار)
- ✅ صفحة تسجيل الدخول متعددة الأدوار
- ✅ لوحة تحكم العميل الكاملة
- ✅ لوحة تحكم السائق الكاملة  
- ✅ لوحة الإدارة الشاملة

#### 🔐 **الأمان والمصادقة**
- ✅ نظام مصادقة JWT
- ✅ حماية الصفحات المحمية
- ✅ التوجيه حسب الدور

#### 🌐 **دعم اللغات**
- ✅ العربية (RTL)
- ✅ الفرنسية  
- ✅ الإنجليزية
- ✅ الإسبانية

### 🚀 **كيفية تشغيل النظام:**

```bash
# 1. تثبيت المكتبات
npm install

# 2. تشغيل الخادم
npm run dev

# 3. تشغيل اختبار شامل
./test-system.sh
```

### 🌐 **الروابط المهمة:**
- **الصفحة الرئيسية:** http://localhost:3000
- **تسجيل الدخول:** http://localhost:3000/fr/signin
- **لوحة العميل:** http://localhost:3000/fr/client/dashboard
- **لوحة السائق:** http://localhost:3000/fr/livreur/dashboard
- **لوحة الإدارة:** http://localhost:3000/fr/admin/super-dashboard

### 🔑 **بيانات تجريبية:**
| الدور | البريد الإلكتروني | كلمة المرور |
|-------|------------------|-------------|
| عميل | client@gatexpress.ma | client123 |
| سائق | driver@gatexpress.ma | driver123 |
| إدارة | admin@gatexpress.ma | admin123 |

### 📋 **الميزات المكتملة:**

#### 👤 **العملاء:**
- ✅ تسجيل الدخول
- ✅ لوحة تحكم شاملة
- ✅ تتبع الطرود
- ✅ إحصائيات الشحنات
- ✅ طلب شحنات جديدة (UI)

#### 🚚 **السائقين:**
- ✅ تسجيل الدخول
- ✅ لوحة تحكم متكاملة
- ✅ إدارة التوصيلات
- ✅ تتبع الأرباح
- ✅ معلومات المركبة

#### 🛡️ **الإدارة:**
- ✅ لوحة تحكم شاملة
- ✅ إدارة المستخدمين
- ✅ إدارة الطرود
- ✅ إدارة السائقين
- ✅ إدارة المخازن
- ✅ التقارير والإحصائيات
- ✅ الإعدادات العامة

### 🔄 **ما يحتاج إكمال (الـ 50% المتبقية):**

#### 🗄️ **قاعدة البيانات (أولوية عالية)**
- ❌ نشر مخطط Supabase الكامل
- ❌ ربط APIs بقاعدة البيانات الحقيقية
- ❌ إنشاء المستخدم الإداري الأول

#### 📱 **الوظائف التفاعلية**
- ❌ تطبيق نموذج إنشاء الشحنات
- ❌ نظام الدفع
- ❌ تتبع GPS الفعلي
- ❌ الإشعارات الفورية

#### 🔧 **APIs المتقدمة**
- ❌ API إدارة الطرود الكامل
- ❌ API الإحصائيات
- ❌ API نظام الإشعارات
- ❌ API إدارة المخازن

#### 🎯 **التحسينات**
- ❌ تحسين الأداء
- ❌ اختبارات وحدة
- ❌ توثيق API
- ❌ تطبيق الهاتف

## 🚀 À propos

GatExpress (Gateway Africa Transport Express) est une application web moderne de gestion logistique développée pour une entreprise de transport marocaine. Le système offre une solution complète pour la gestion des expéditions, le suivi des colis, la génération de devis et la communication client.

## ✨ Fonctionnalités Principales

### Frontend Public
- **Site Web Multilingue** : Support complet pour l'arabe, français, anglais et espagnol
- **Système de Suivi** : Suivi en temps réel des colis avec codes de tracking
- **Générateur de Devis** : Calcul automatique des prix selon les services
- **Formulaire de Contact** : Communication directe avec l'équipe
- **Design Responsive** : Interface optimisée pour tous les appareils
- **Interface RTL** : Support complet pour l'arabe avec direction RTL

### Dashboard Administrateur
- **Gestion des Expéditions** : Création, modification et suivi des envois
- **Gestion de la Flotte** : Surveillance des véhicules
- **Gestion Clients** : Base de données clients complète
- **Rapports et Analytics** : Statistiques détaillées
- **Système de Connexion** : Accès sécurisé à l'administration

### APIs
- **API Expéditions** : Gestion CRUD des envois
- **API Devis** : Calcul automatique des tarifs
- **API Contact** : Traitement des messages clients

## 🛠️ Technologies Utilisées

- **Framework** : Next.js 15 avec App Router
- **UI/UX** : Tailwind CSS + Shadcn/ui Components
- **Icons** : Lucide React
- **TypeScript** : Typage statique complet
- **Styling** : CSS Modules et Tailwind
- **Internationalisation** : Système de dictionnaires multilingues

## 📁 Structure du Projet

```
gatexpress-logistics/
├── app/
│   ├── [locale]/           # Pages avec support multilingue
│   │   ├── dictionaries/   # Fichiers de traduction
│   │   ├── layout.tsx      # Layout principal
│   │   └── page.tsx        # Page d'accueil
│   ├── admin/              # Dashboard administrateur
│   │   ├── login/          # Page de connexion admin
│   │   └── page.tsx        # Dashboard principal
│   ├── api/                # Routes API
│   │   ├── shipments/      # API gestion expéditions
│   │   ├── quotes/         # API gestion devis
│   │   └── contact/        # API gestion contacts
│   ├── globals.css         # Styles globaux
│   └── layout.tsx          # Layout racine
├── components/
│   ├── ui/                 # Composants UI réutilisables
│   ├── header.tsx          # En-tête navigation
│   ├── footer.tsx          # Pied de page
│   ├── tracking-section.tsx # Section suivi
│   ├── services-section.tsx # Section services
│   ├── quote-section.tsx   # Section devis
│   ├── contact-section.tsx # Section contact
│   └── language-switcher.tsx # Sélecteur de langue
├── lib/                    # Utilitaires
├── hooks/                  # Hooks personnalisés
└── middleware.ts           # Middleware de routing
```

## 🚀 Installation et Démarrage

### Prérequis
- Node.js 18+
- pnpm (recommandé) ou npm

### Installation
```bash
# Cloner le projet
git clone <repository-url>
cd gatexpress-logistics

# Installer les dépendances
pnpm install

# Démarrer en mode développement
pnpm dev
```

### Accès
- **Site Public** : http://localhost:3000
- **Admin Dashboard** : http://localhost:3000/admin
- **Connexion Admin** : admin@gatexpress.ma / admin123

## 🌍 Langues Supportées

- **Français** (`/fr`) - Langue par défaut
- **Arabe** (`/ar`) - Support RTL complet
- **Anglais** (`/en`)
- **Espagnol** (`/es`)

## 📱 Fonctionnalités Détaillées

### 1. Système de Suivi
- Code de test : `123456` (statut : livré)
- Suivi en temps réel avec localisation
- Historique complet des mouvements

### 2. Générateur de Devis
- **Transport Express** : Calcul par poids
- **Transport Standard** : Calcul par nombre de colis
- **Stockage** : Calcul par surface et durée
- Tarification automatique selon la distance

### 3. Services Proposés
- **Transport Routier** : Inter-villes avec suivi
- **Expédition Express** : Livraison 24-48h
- **Stockage Sécurisé** : Entrepôts surveillés

### 4. Contact et Support
- **Téléphone** : +212 635 23 91 95
- **Email** : info@gatexpress.ma
- **WhatsApp** : Integration directe
- **Adresse** : Echemaia, Youssoufia, Maroc

## 🔧 Configuration

### Variables d'Environnement
```env
# Base URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# API Keys (à configurer selon vos besoins)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_api_key
SENDGRID_API_KEY=your_sendgrid_key
DATABASE_URL=your_database_url
```

### Middleware de Routing
Le middleware gère automatiquement :
- Redirection vers la langue par défaut (français)
- Detection de la langue préférée
- URLs propres pour chaque langue

## 📊 API Endpoints

### Expéditions
- `GET /api/shipments` - Liste des expéditions
- `GET /api/shipments?tracking=CODE` - Recherche par code
- `POST /api/shipments` - Créer une expédition

### Devis
- `POST /api/quotes` - Générer un devis
- `GET /api/quotes` - Liste des devis

### Contact
- `POST /api/contact` - Envoyer un message
- `GET /api/contact` - Liste des messages

## 🎨 Personnalisation

### Couleurs de Marque
```css
/* Rouge principal */
--primary-red: #e53935;

/* Jaune secondaire */
--secondary-yellow: #fbc02d;

/* Gradients */
.brand-gradient {
  background: linear-gradient(135deg, #e53935, #fbc02d);
}
```

### Composants UI
Basés sur Shadcn/ui avec personnalisation :
- Cartes avec ombres élégantes
- Boutons avec transitions fluides
- Formulaires avec validation
- Badges de statut colorés

## 🔐 Sécurité

- Validation côté client et serveur
- Protection CSRF intégrée
- Sanitization des données
- Headers de sécurité configurés

## 📈 Évolutions Futures

- [ ] Intégration base de données réelle
- [ ] Système de notifications push
- [ ] Tracking GPS en temps réel
- [ ] Paiement en ligne
- [ ] Application mobile
- [ ] API REST complète
- [ ] Système de facturation
- [ ] Gestion multi-utilisateurs

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/nouvelle-fonctionnalite`)
3. Commit les changements (`git commit -am 'Ajout nouvelle fonctionnalité'`)
4. Push vers la branche (`git push origin feature/nouvelle-fonctionnalite`)
5. Créer une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Support

Pour toute question ou support :
- **Email** : support@gatexpress.ma
- **Téléphone** : +212 635 23 91 95
- **Site Web** : https://gatexpress.ma

---

**Développé avec ❤️ pour GatExpress - Gateway Africa Transport Express**
# gatexpress-TEST
