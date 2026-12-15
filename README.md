# LookSeeGo · Site du street band

[Accueil](https://biselxyorick.github.io/lookseego-website/site/) · [Agenda](https://biselxyorick.github.io/lookseego-website/site/agenda/) · [Espace pro](https://biselxyorick.github.io/lookseego-website/site/festivals/)

Le site est écrit en HTML, CSS et JavaScript. GitHub Pages le publie depuis la branche `main`. Le site destiné au public se trouve dans `site/`. La racine du dépôt conserve l’ancienne adresse de présentation pour les festivals.

## Annoncer un concert

1. Ajouter une ligne dans [dates.txt](site/agenda/dates.txt) une fois le concert confirmé. Utiliser le même format que les autres dates. L’ordre des lignes est libre.
2. Vérifier que le lieu figure dans [lieux.txt](site/agenda/lieux.txt). S’il manque, ajouter ses coordonnées vérifiées. Sans elles, la date apparaît dans l’agenda mais pas sur la carte.
3. Ouvrir l’agenda et vérifier la date, le lieu et le lien. Si c’est le prochain concert, vérifier aussi le compteur de la page d’accueil.

Les six champs sont séparés par des points-virgules. Conserver les séparateurs des champs vides et éviter les points-virgules dans le texte. Une ligne qui commence par `#` est ignorée.

```text
# Début ; fin ; événement ; lieu ; lien ; infos
2027-01-01 ; ; Festival « Musique et Neige » ; Les Diablerets/VD ; https://monbillet.ch/musique-et-neige ; Vendredi 18h15 · Salle des Congrès Claude Nicollier
```

- Écrire les dates au format `AAAA-MM-JJ`. La fin reste vide pour une seule journée.
- Privilégier un lien direct vers la billetterie. Le lien et les informations pratiques sont facultatifs.
- La page d’accueil et l’agenda lisent le même fichier. Le lendemain du dernier jour, le concert rejoint les archives selon l’heure de Zurich.
- En cas d’annulation avant le concert, retirer la ligne des dates publiques ou la commenter avec `#`. Pour préserver le décompte des archives, garder les mentions d’annulation sur les anciennes dates.

Pour la carte, le format est `Nom ; latitude ; longitude ; variantes`. Utiliser un point décimal et séparer les variantes par `|`. Le canton est retiré lors de la recherche du lieu, par exemple `Sion/VS` devient `Sion`.

## Mettre à jour l’Espace pro

Modifier uniquement [site/festivals/index.html](site/festivals/index.html) pour changer les formules, tarifs, conditions et informations techniques. Le fichier [index.html](index.html) à la racine redirige vers cette page en conservant les paramètres et les ancres, notamment [le lien vers les tarifs](https://biselxyorick.github.io/lookseego-website/#lsg-formules). En intégration dans un cadre Jimdo, la page communique sa hauteur via `lsgHeight`.

- **Dossier de presse** — Remplacer [le PDF](site/assets/lookseego-dossier-de-presse.pdf) au même emplacement, puis actualiser la taille indiquée sur le bouton. Tester le téléchargement et les liens du PDF en navigation privée.
- **Logos** — Les fichiers individuels et l’archive ZIP se trouvent dans [logo-kit](site/assets/logo-kit/). Mettre à jour les deux ensemble.
- **Rider technique** — Le document complet reste disponible sur demande par e-mail. Le site affiche un résumé.

## Recevoir une demande de concert

Les boutons de réservation de l’accueil et de l’Espace pro mènent au [formulaire](https://biselxyorick.github.io/lookseego-website/site/contact/#reservation). Toutes les demandes du site vont à `info@lookseego.com`. Les adresses de contact direct et la demande de rider restent des liens e-mail.

- Dans [Workflow](https://formspree.io/forms/mwlbbyog/workflow), ouvrir **Actions → Email** et contrôler le destinataire dans **Send to**. L’adresse `info@lookseego.com` doit être vérifiée dans **Account → Linked Emails** pour être sélectionnable. Consulter [Submissions](https://formspree.io/forms/mwlbbyog/submissions) pour retrouver les demandes.
- Copier l’URL publique fournie dans **Integration** dans l’attribut `action` du [formulaire](site/contact/index.html). [Le script d’envoi](site/assets/reservation.js) utilise la même URL que l’envoi HTML sans JavaScript. Le champ `email` sert à répondre à l’organisateur et le champ `_gotcha` aide à repérer les robots.
- Après un changement de formulaire ou de domaine, envoyer une demande marquée TEST. Vérifier sa présence dans le tableau de bord, sa réception par e-mail et l’adresse de réponse. En cas d’absence, contrôler les indésirables, les filtres antispam de Formspree et le quota mensuel.
- La confirmation à l’écran indique que le service a accepté la demande. Le groupe confirme ensuite la date. Si l’envoi échoue, la saisie reste disponible dans le formulaire avec JavaScript.
- Garder les demandes, les liens de connexion et les clés privées hors du dépôt public. [Politique de confidentialité de Formspree](https://formspree.io/legal/privacy-policy/).


## Autres contenus

| Élément | Fichiers à consulter |
| --- | --- |
| Accueil, prochaine date et statistiques | [site/index.html](site/index.html) |
| Concerts, archives et carte | [site/agenda/index.html](site/agenda/index.html) |
| Groupe et portraits | [LookSeeQuoi](site/lookseequoi/index.html) et [Les Zikos](site/les-zikos/index.html) |
| Photos et vidéos | [En images](site/en-images/index.html) et [assets](site/assets/) |
| Musique et interviews | [Les Sons](site/les-sons/index.html), [pistes et formes d’onde](site/assets/sons/sons.js) et [lecteur](site/assets/player.js) |
| Formulaire de contact | [Page de contact](site/contact/index.html) et [envoi par Formspree](site/assets/reservation.js) |
| Styles et couleurs | [site.css](site/assets/site.css) et [accent.js](site/assets/accent.js) |

Les menus et pieds de page sont présents dans plusieurs fichiers HTML. Lors d’un changement de navigation, contrôler les versions ordinateur et mobile, y compris la page d’erreur.

## Tester et publier

Depuis la racine du dépôt, lancer un serveur local avec Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Ouvrir [le site local](http://127.0.0.1:8000/site/). L’ouverture directe des fichiers HTML depuis le disque peut empêcher le chargement de l’agenda. Le serveur Python permet de tester [le modèle de page 404](http://127.0.0.1:8000/site/404.html) mais ne traite pas les modèles Jekyll.

1. Vérifier les changements sur une branche de travail. Contrôler au clavier que « Aller au contenu » mène au début de l’Espace pro, puis que la touche Tab atteint « Demander une date ».
2. Après validation, intégrer les modifications dans `main`. Suivre le déploiement dans [GitHub Actions](https://github.com/biselxyorick/lookseego-website/actions).
3. Tester les pages modifiées sur GitHub Pages. Pour une erreur 404, ouvrir une URL inexistante à plusieurs niveaux et vérifier les boutons de retour vers l’accueil et l’agenda.

### Page introuvable et changement de domaine

Le texte et la navigation de la page d’erreur se modifient dans [site/404.html](site/404.html). Conserver le préfixe `./` pour les chemins locaux de ce modèle. Lors de la publication, Jekyll utilise [404.html](404.html) à la racine pour adapter ces chemins au site, quelle que soit l’URL saisie.

Si le contenu de `site/` est un jour servi directement à la racine d’un domaine, adapter les chemins de la page d’erreur et la configuration de l’hébergement avant la mise en ligne. Contrôler également les anciennes adresses [l-agenda](site/l-agenda/index.html) et [contact-book](site/contact-book/index.html).
