# 30' APQ Maroni — Guide de déploiement et APK

## URL finale de l'appli
**https://circo-maroni.github.io/apq/**

---

## ÉTAPE 1 — Pousser les fichiers sur GitHub

### Depuis ton ordinateur (terminal) :

```bash
# 1. Cloner le dépôt
git clone https://github.com/circo-maroni/apq.git
cd apq

# 2. Copier les fichiers du ZIP dans le dossier apq/
#    (index.html, manifest.json, sw.js, icon-192.png, icon-512.png)

# 3. Pousser
git add .
git commit -m "APQ Maroni - 99 activités physiques quotidiennes"
git push origin main
```

### Ou directement sur github.com (sans terminal) :

1. Aller sur https://github.com/circo-maroni/apq
2. Cliquer **Add file** → **Upload files**
3. Glisser les 5 fichiers : index.html, manifest.json, sw.js, icon-192.png, icon-512.png
4. Cliquer **Commit changes**

---

## ÉTAPE 2 — Activer GitHub Pages

1. Sur le dépôt https://github.com/circo-maroni/apq
2. Aller dans **Settings** → **Pages** (menu de gauche)
3. Source : **Deploy from a branch**
4. Branch : **main** / dossier **/ (root)**
5. Cliquer **Save**
6. Attendre 2-3 minutes
7. Vérifier que https://circo-maroni.github.io/apq/ fonctionne

---

## ÉTAPE 3 — Générer l'APK sur PWABuilder

1. Aller sur **https://www.pwabuilder.com/**
2. Dans le champ URL, coller :
   ```
   https://circo-maroni.github.io/apq/
   ```
3. Cliquer **Start**
4. PWABuilder analyse le site (attendre ~30 secondes)
5. Il devrait afficher un bon score (manifest ✓, service worker ✓, HTTPS ✓)
6. Cliquer **Package for stores**
7. Choisir **Android**
8. Sélectionner **"Other Android stores"** (= APK direct, pas besoin de compte Google Play)
9. Configurer :
   - App name : `APQ Maroni`
   - Package ID : `io.github.circomaroni.apq`
   - Laisser le reste par défaut
10. Cliquer **Generate**
11. Télécharger le fichier `.apk`

---

## ÉTAPE 4 — Distribuer l'APK aux enseignants

### Par WhatsApp :
- Renommer le fichier en `apq-maroni.apk`
- L'envoyer comme document (pas comme photo)
- L'enseignant ouvre → installe → c'est prêt

### Par email :
- Pièce jointe (< 50 Ko !)
- L'enseignant télécharge et installe

### Par clé USB :
- Copier l'APK sur la clé
- Sur le téléphone : ouvrir avec un gestionnaire de fichiers

### Note : à la première installation Android
Le téléphone peut afficher « Source inconnue ». 
→ Aller dans Paramètres → Sécurité → Autoriser l'installation depuis cette source
→ C'est normal et sans risque pour un APK que tu as généré toi-même.

---

## Résumé technique

| Élément | Détail |
|---------|--------|
| Taille  | ~45 Ko (ultra léger) |
| Hors ligne | ✓ Fonctionne sans internet |
| Activités | 99 sur 3 cycles, 24 familles |
| Recherche | ✓ Intégrée |
| Sources | Eduscol, Ac. Paris, Créteil, Tarn, AEFE, USEP, fédérations |

---

Jean Bruno Verriere
Conseiller pédagogique EPS
Circonscription du Maroni
