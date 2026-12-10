/* ============================================================
   CONTENU DE L'APPLICATION 30' APQ — CIRCONSCRIPTION DU MARONI
   Pour modifier une activité : changer le texte entre guillemets.
   Pour ajouter une activité : copier un bloc { ... } complet,
   le coller à la suite (avec une virgule) et le modifier.
   Penser à changer la date de MISE_A_JOUR ci-dessous.
   ============================================================ */

const MISE_A_JOUR = "10 décembre 2026";

const CYCLES = [
  {
    "id": "c1",
    "nom": "Cycle 1",
    "niveaux": "PS — MS — GS",
    "intro": "Agir dans l'espace, dans la durée et sur les objets. Adapter ses équilibres et ses déplacements.",
    "familles": [
      {
        "id": "c1-loc",
        "nom": "Se déplacer",
        "type": "Locomotion",
        "icone": "run",
        "activites": [
          {
            "titre": "Le parcours des animaux",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Plots, cerceaux",
            "deroulement": "Les élèves se déplacent en imitant des animaux au signal : sauter comme une grenouille, ramper comme un serpent, galoper comme un cheval, marcher comme un crabe.",
            "regles": "Changer d'animal au signal. Respecter l'espace des autres.",
            "variantes": "Enchaîner 2 animaux. Ajouter un parcours avec zones dédiées à chaque animal.",
            "schema": "T;Z 14 60 44 80 s Départ;Z 262 60 44 80 g Arrivée;P 36 100 a;C 98 100 y;C 160 100 y;C 222 100 y;R 50 100 88 100;R 108 100 150 100;R 170 100 212 100;R 232 100 258 100;X 98 78 grenouille;X 160 78 serpent;X 222 78 cheval;X 98 128 sauts;X 160 128 ramper;X 222 128 galop;X 160 176 un_animal_par_atelier"
          },
          {
            "titre": "Les déménageurs",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "Objets variés, 2 zones délimitées",
            "deroulement": "Deux équipes transportent un maximum d'objets d'une zone à l'autre en un temps donné. Les élèves courent, déposent et reviennent.",
            "regles": "Un seul objet à la fois. Ne pas lancer. Au signal, on compte.",
            "variantes": "Imposer le mode de transport (sur la tête, sous le bras). Compter par couleur.",
            "schema": "T;Z 14 14 60 172 y Stock;Z 246 14 60 172 g Maison;B 32 44;B 52 66;B 30 96;B 56 118;B 36 150;B 58 164;P 100 60 a;R 112 60 238 60;P 100 140 b;R 112 140 238 140;S 238 80 112 80;S 238 120 112 120;X 175 101 un_objet_à_la_fois"
          },
          {
            "titre": "1, 2, 3 soleil",
            "duree": 8,
            "lieu": "Cour",
            "materiel": "Aucun",
            "deroulement": "Un meneur se retourne et dit « 1, 2, 3, soleil ! ». Les autres avancent quand il a le dos tourné et s'immobilisent quand il se retourne.",
            "regles": "Vu en mouvement = retour au départ. Le premier arrivé au mur devient meneur.",
            "variantes": "Déplacement imposé (cloche-pied, marche arrière, pas de géant).",
            "schema": "T;Z 290 14 16 172 s;P 268 100 c M;L 46 16 46 184;P 34 40 a;P 34 80 a;P 34 120 a;P 34 160 a;R 48 40 122 40;R 48 80 160 80;R 48 120 108 120;R 48 160 140 160;X 268 74 meneur"
          },
          {
            "titre": "Le train des couleurs",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Plots de 4 couleurs",
            "deroulement": "Plots aux quatre coins. L'enseignant annonce une couleur, les élèves courent vers le plot. Enchaîner de plus en plus vite.",
            "regles": "Bien écouter. Ne pas bousculer.",
            "variantes": "Deux couleurs (aller-retour). Remplacer par des formes ou nombres.",
            "schema": "T;C 34 30 r;C 286 30 y;C 34 170 w;C 286 170 g;X 34 54 rouge;X 286 54 jaune;X 34 150 bleu;X 286 150 vert;P 150 92 a;P 172 108 a;P 140 116 a;P 166 84 a;R 178 100 272 42;R 146 124 48 162;X 160 64 «_jaune_!_»"
          },
          {
            "titre": "Le renard dans le poulailler",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Cerceaux (refuges)",
            "deroulement": "Un ou deux renards touchent les poules. Les poules se réfugient dans les cerceaux (max 2 par cerceau). Au signal, changer de cerceau.",
            "regles": "Max 5 s dans un refuge. Poule touchée = renard.",
            "variantes": "Réduire les cerceaux. Imposer un mode de déplacement.",
            "schema": "T;H 60 50;H 160 40;H 262 62;H 82 150;H 236 150;P 60 50 a;P 160 40 a;P 118 104 a;P 196 112 a;P 146 146 c R;R 158 140 186 120;X 262 92 refuge"
          }
        ]
      },
      {
        "id": "c1-saut",
        "nom": "Sauter",
        "type": "Locomotion",
        "icone": "jump",
        "activites": [
          {
            "titre": "Saute-cerceau à deux",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "1 cerceau pour 2",
            "deroulement": "Par deux : un relève le cerceau, le passe par-dessus l'autre et le pose devant. L'autre saute dedans pieds joints. Inverser.",
            "regles": "PS : 4 sauts. MS : 6. GS : 8.",
            "variantes": "Augmenter la distance. Course entre binômes.",
            "schema": "T;H 50 100;H 110 100;H 170 100;H 230 100;P 50 100 a;P 92 56 b;X 92 36 partenaire;J 50 92 110 92;J 110 92 170 92;J 170 92 230 92;X 160 160 le_cerceau_passe_par-dessus,_on_saute_dedans"
          },
          {
            "titre": "La rivière à traverser",
            "duree": 8,
            "lieu": "Cour",
            "materiel": "Craie ou cordes",
            "deroulement": "Tracer une « rivière » de 50 cm à 1 m. Sauter par-dessus sans tomber dedans. Élargir progressivement.",
            "regles": "Pieds joints. Réception genoux fléchis.",
            "variantes": "Cerceaux au milieu. Sauter en longueur sur tapis.",
            "schema": "T;Z 142 14 36 172 w Rivière;P 104 60 a;J 112 60 204 60;P 104 140 a;J 112 140 204 140;X 160 104 50_cm_à_1_m"
          },
          {
            "titre": "Le kangourou champion",
            "duree": 8,
            "lieu": "Cour",
            "materiel": "Plots",
            "deroulement": "3 sauts enchaînés pieds joints. Marquer la distance. Battre son record.",
            "regles": "Pas de course d'élan. 3 essais, meilleur retenu.",
            "variantes": "Contrebas. Enchaîner cloche-pied et pieds joints.",
            "schema": "T;L 40 20 40 180;P 28 100 a;J 40 96 92 96;J 92 96 144 96;J 144 96 196 96;C 200 112 y;X 200 136 record_perso;X 66 70 1;X 118 70 2;X 170 70 3"
          }
        ]
      },
      {
        "id": "c1-lanc",
        "nom": "Lancer",
        "type": "Manipulation",
        "icone": "throw",
        "activites": [
          {
            "titre": "Le bowling des bouteilles",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "6 bouteilles lestées, balles",
            "deroulement": "Faire rouler une balle pour renverser des bouteilles en triangle à 3-4 m.",
            "regles": "Rouler, pas lancer en l'air. 2 essais par passage.",
            "variantes": "Éloigner la ligne. Ballons de tailles différentes.",
            "schema": "T;L 70 20 70 180;X 108 30 ligne_de_lancer;P 48 100 a;B 80 100;S 86 100 222 100;Q 238 100;Q 254 90;Q 254 110;Q 270 80;Q 270 100;Q 270 120;X 150 124 3_à_4_m"
          },
          {
            "titre": "Les lanceurs précis",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Sacs de graines, cerceaux au sol",
            "deroulement": "Lancer des sacs dans des cerceaux à 2, 3, 4 m. Points selon la distance.",
            "regles": "Lancer par-dessous. 3 lancers par passage.",
            "variantes": "Cibles verticales. Main non dominante.",
            "schema": "T;L 50 20 50 180;P 34 100 a;H 120 100;H 190 100;H 260 100;J 50 96 118 96;X 120 72 1_pt;X 190 72 2_pts;X 260 72 3_pts;X 120 132 2_m;X 190 132 3_m;X 260 132 4_m"
          },
          {
            "titre": "La croix des couleurs",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Craies de couleur",
            "deroulement": "Croix de 5 carrés colorés au sol. Un annonce, l'autre saute dans la case puis revient au centre.",
            "regles": "1 point par saut réussi. Après 5, changer.",
            "variantes": "Séries de 2-3 couleurs. Chiffres ou lettres.",
            "schema": "T;SQ 140 76 40 n;SQ 140 32 40 r;SQ 140 120 40 y;SQ 96 76 40 w;SQ 184 76 40 g;P 160 96 a;J 160 90 160 56;P 266 96 b;X 266 70 «_rouge_!_»"
          },
          {
            "titre": "Le relais biathlon",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "Cerceaux, sacs, plots",
            "deroulement": "Équipes de 4 : courir un tour, lancer 2 sacs dans un cerceau, relais. Pénalité si raté.",
            "regles": "Équilibre 5 s sur un pied par lancer raté.",
            "variantes": "Plus de lancers. Varier la distance.",
            "schema": "T;Z 14 70 48 60 s Relais;P 38 104 a;O 140 100 66 56;C 140 44 y;C 206 100 y;C 140 156 y;C 74 100 y;L 238 24 238 176;H 282 70;H 282 130;J 238 96 280 72;X 278 104 2_lancers;X 140 104 1_tour"
          }
        ]
      },
      {
        "id": "c1-coll",
        "nom": "Jeux collectifs",
        "type": "Coopération",
        "icone": "team",
        "activites": [
          {
            "titre": "Les queues du diable",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "Foulards, plots",
            "deroulement": "Chaque élève a un foulard (queue). 2-3 diables attrapent les queues.",
            "regles": "Ne pas tenir sa queue. Fin quand 3 élèves restent.",
            "variantes": "Tout le monde chasseur et proie.",
            "schema": "T;P 60 50 q;P 140 36 q;P 232 56 q;P 84 146 q;P 200 150 q;P 272 128 q;P 252 96 q;P 160 100 c D;P 110 90 c D;R 172 96 222 64;R 102 102 88 132"
          },
          {
            "titre": "La rivière aux crocodiles",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Plots (rivière 3-4 m)",
            "deroulement": "Traverser sans être touché par les crocodiles qui se déplacent latéralement.",
            "regles": "Crocodiles dans la rivière. Touché = crocodile.",
            "variantes": "Réduire la largeur. Ajouter des îles.",
            "schema": "T;Z 14 14 54 172 s Rive;Z 252 14 54 172 s Rive;Z 118 14 84 172 w Rivière;P 160 62 c C;P 160 140 c C;V 184 40 184 90;V 184 112 184 162;P 40 52 a;P 40 100 a;P 40 148 a;R 54 52 264 76;R 54 148 264 124"
          },
          {
            "titre": "Les sorciers",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "Chasubles",
            "deroulement": "2-3 sorciers pétrifient en touchant. Délivrer en passant sous les bras du pétrifié.",
            "regles": "Changer de sorciers toutes les 2 min.",
            "variantes": "Délivrance par 2 simultanés.",
            "schema": "T;P 76 56 c S;P 244 146 c S;R 88 60 134 82;P 160 98 x;X 160 72 pétrifié;P 96 140 a;R 108 134 150 106;P 252 52 a;P 44 150 a;X 160 178 passer_sous_les_bras_pour_délivrer"
          },
          {
            "titre": "Nourrir les animaux",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Coupelles, images, bouchons",
            "deroulement": "Boucle avec animaux. Courir et déposer un bouchon devant chaque animal puis relais.",
            "regles": "Sans s'arrêter. Relais main dans la main.",
            "variantes": "Reconstituer un puzzle. Ordre imposé.",
            "schema": "T;O 160 100 92 58;Y 160 28;Y 268 100;Y 160 172;Y 52 100;Z 18 18 58 46 s Relais;P 36 48 a;P 58 48 a;X 160 104 boucle_de_course"
          }
        ]
      },
      {
        "id": "c1-danse",
        "nom": "Danse & Expression",
        "type": "Expression",
        "icone": "star",
        "activites": [
          {
            "titre": "Écoute et danse",
            "duree": 10,
            "lieu": "Salle/Cour",
            "materiel": "Musique variée",
            "deroulement": "Bouger en rythme. Pause au changement de musique, reprise avec un autre style.",
            "regles": "Ne pas s'arrêter pendant la musique.",
            "variantes": "Gestes imposés. Miroir par 2.",
            "schema": "T;M 36 34;M 286 40;F 74 156 up a .6;F 136 160 star b .6;F 200 156 run a .6;F 262 160 statue b .6;X 160 34 bouger_sur_la_musique|se_figer_à_l'arrêt"
          },
          {
            "titre": "Les statues dansantes",
            "duree": 8,
            "lieu": "Salle/Cour",
            "materiel": "Musique, tambourin",
            "deroulement": "Danser librement, se figer quand la musique s'arrête. Tenir 5 s.",
            "regles": "Postures variées : sur un pied, accroupi, bras levés.",
            "variantes": "Statue par 2. Thème imposé.",
            "schema": "T;M 34 30;F 70 164 tree a .62;F 134 164 statue b .62;F 196 164 crouch a .62;F 258 164 up b .62;X 160 30 la_musique_s'arrête_:_statue_5_s"
          },
          {
            "titre": "La danse des animaux",
            "duree": 10,
            "lieu": "Salle",
            "materiel": "Musique",
            "deroulement": "Imiter des animaux avec tout le corps : éléphant lourd, papillon léger, serpent ondulant.",
            "regles": "Tout l'espace. Changer au signal.",
            "variantes": "Enchaîner 2 animaux. Un fait, l'autre devine.",
            "schema": "T;F 70 150 lean a .7;X 70 176 éléphant;F 160 150 up b .65;X 160 176 papillon;F 252 150 lie a .8;X 252 176 serpent"
          },
          {
            "titre": "Le chef d'orchestre corporel",
            "duree": 8,
            "lieu": "Salle",
            "materiel": "Aucun",
            "deroulement": "Un meneur propose des mouvements que le groupe reproduit en rythme. Rotation.",
            "regles": "Rester en rythme. Mouvements simples.",
            "variantes": "3 mouvements de mémoire. Avec musique.",
            "schema": "T;RING 160 104 62 9 a;P 160 104 c M;X 160 26 tous_reproduisent_le_geste"
          }
        ]
      },
      {
        "id": "c1-bien",
        "nom": "Bien-être & Respiration",
        "type": "Retour au calme",
        "icone": "seated",
        "activites": [
          {
            "titre": "La respiration du ballon",
            "duree": 5,
            "lieu": "Classe",
            "materiel": "Aucun",
            "deroulement": "Assis, mains sur le ventre. Inspirer par le nez (gonfler), expirer par la bouche (dégonfler).",
            "regles": "Inspiration 3 s, expiration 3 s. Yeux fermés.",
            "variantes": "Plume sur la main. Respiration guidée.",
            "schema": "F 64 172 seated a 1.25;W 3 0 3 0"
          },
          {
            "titre": "L'arbre qui grandit",
            "duree": 5,
            "lieu": "Classe/Cour",
            "materiel": "Aucun",
            "deroulement": "Debout, lever les bras en inspirant, redescendre en expirant. Finir sur un pied.",
            "regles": "Très lent. Coordonner respiration et mouvement.",
            "variantes": "Le vent. Par 2. Yeux fermés.",
            "schema": "F 62 178 stand a .95;R 92 112 118 112;F 160 178 up a .95;R 192 112 218 112;F 256 178 tree a .95;X 105 130 inspire;X 205 130 sur_un_pied"
          },
          {
            "titre": "Le chat qui s'étire",
            "duree": 5,
            "lieu": "Classe",
            "materiel": "Tapis optionnel",
            "deroulement": "À quatre pattes : arrondir le dos en expirant, creuser en inspirant. Lentement.",
            "regles": "Synchroniser. 5-8 répétitions.",
            "variantes": "Posture de l'enfant ensuite. Ronronnement.",
            "schema": "F 92 150 cat a 1.3;F 232 150 cow b 1.3;X 92 178 expire_:_dos_rond;X 232 178 inspire_:_dos_creux;V 142 110 184 110"
          },
          {
            "titre": "La météo intérieure",
            "duree": 5,
            "lieu": "Classe",
            "materiel": "Aucun",
            "deroulement": "Yeux fermés, décrire sa météo : soleil, nuage, orage, pluie. Puis 3 grandes respirations.",
            "regles": "Pas de jugement. Chacun ressent ce qu'il ressent.",
            "variantes": "Dessiner sa météo. Geste par émotion.",
            "schema": "WX 50 80 sun;WX 125 80 cloud;WX 200 80 storm;WX 275 80 rain;X 50 122 content;X 125 122 un_peu_triste;X 200 122 en_colère;X 275 122 fatigué;X 160 168 puis_3_grandes_respirations"
          },
          {
            "titre": "Le papillon qui respire",
            "duree": 5,
            "lieu": "Classe",
            "materiel": "Aucun",
            "deroulement": "Assis en papillon. Monter genoux en inspirant, descendre en expirant.",
            "regles": "Doux. Dos droit. 8-10 battements.",
            "variantes": "Yeux fermés. Histoire du papillon.",
            "schema": "F 78 168 butterfly a 1.55;W 4 0 4 0"
          },
          {
            "titre": "La bougie",
            "duree": 5,
            "lieu": "Classe",
            "materiel": "Aucun",
            "deroulement": "L'enseignant lève un doigt. L'élève souffle doucement et longuement pour éteindre.",
            "regles": "Le plus longtemps possible. 5 fois.",
            "variantes": "2-3 bougies. Concours du souffle.",
            "schema": "F 72 172 seated a 1.2;S 112 108 196 108;S 112 122 196 122;BOUGIE 232 150;X 160 178 souffler_longtemps,_doucement"
          }
        ]
      },
      {
        "id": "c1-equi",
        "nom": "Équilibre",
        "type": "Locomotion",
        "icone": "tree",
        "activites": [
          {
            "titre": "Le chemin des funambules",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Cordes, bancs, lattes",
            "deroulement": "Marcher sur lignes, cordes ou bancs en maintenant l'équilibre.",
            "regles": "Ne pas descendre. Reprendre si chute.",
            "variantes": "Objet sur la tête. Yeux fermés. Marche arrière.",
            "schema": "T;U 22 146 98 146;BENCH 116 141 84;U 218 146 298 146;F 60 144 up a .5;X 60 168 corde_au_sol;X 158 168 banc;X 258 168 à_reculons;R 30 56 290 56"
          },
          {
            "titre": "L'échassier",
            "duree": 8,
            "lieu": "Cour",
            "materiel": "Seaux retournés ou briques",
            "deroulement": "Se déplacer de support en support sans toucher le sol.",
            "regles": "Aide possible. Genoux fléchis.",
            "variantes": "Espacer. Transporter un objet. Chrono.",
            "schema": "T;SQ 30 120 22 y;SQ 82 96 22 y;SQ 134 120 22 y;SQ 186 96 22 y;SQ 238 120 22 y;F 41 120 stand a .45;J 46 116 90 92;J 98 92 142 116;J 150 116 194 92;J 202 92 246 116;X 160 172 de_support_en_support_sans_toucher_le_sol"
          }
        ]
      }
    ]
  },
  {
    "id": "c2",
    "nom": "Cycle 2",
    "niveaux": "CP — CE1 — CE2",
    "intro": "Produire une performance optimale. S'exprimer par une prestation artistique. S'adapter à l'effort.",
    "familles": [
      {
        "id": "c2-cour",
        "nom": "Courir",
        "type": "Athlétisme",
        "icone": "run",
        "activites": [
          {
            "titre": "Le relais navette",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "Plots (15m), témoin",
            "deroulement": "Équipes de 4-5. Course aller-retour avec passage du témoin.",
            "regles": "Témoin à la main. Derrière la ligne.",
            "variantes": "Obstacle au milieu. Retour en marche arrière.",
            "schema": "T;L 50 20 50 180;P 36 60 a;P 22 60 a;P 36 140 b;P 22 140 b;C 262 60 y;C 262 140 y;R 52 52 252 52;S 252 68 52 68;R 52 132 252 132;S 252 148 52 148;X 156 100 15_m"
          },
          {
            "titre": "Vite, vite !",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Coupelles, cerceaux",
            "deroulement": "Relais de vitesse. Le plus de relais en 3 minutes.",
            "regles": "Courir dans son couloir.",
            "variantes": "Mini-haies. Départ au sol.",
            "schema": "T;L 14 66 306 66;L 14 134 306 134;P 32 38 a;P 32 100 b;P 32 162 n;C 280 38 y;C 280 100 y;C 280 162 y;R 46 32 266 32;S 266 44 46 44;R 46 94 266 94;S 266 106 46 106;R 46 156 266 156;S 266 168 46 168;X 160 125 max_de_relais_en_3_min"
          },
          {
            "titre": "La course aux points",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Plots de couleurs",
            "deroulement": "Au signal, courir le plus loin en 6 s. 10m=1pt, 15m=2, 20m=3. Cumul sur 4.",
            "regles": "Battre son record.",
            "variantes": "Varier le temps. Marche arrière.",
            "schema": "T;L 40 20 40 180;P 28 100 a;R 42 100 270 100;C 130 70 y;C 200 70 w;C 270 70 r;X 130 130 10_m_=_1_pt;X 200 150 15_m_=_2_pts;X 266 130 20_m_=_3_pts"
          },
          {
            "titre": "La course de durée",
            "duree": 15,
            "lieu": "Cour",
            "materiel": "Boucle, chrono",
            "deroulement": "Contrat : courir X tours en Y min à allure régulière.",
            "regles": "Régularité, pas vitesse. Pas de marche.",
            "variantes": "Augmenter la durée. Binôme.",
            "schema": "T;O 160 100 112 66;C 48 100 y;C 160 34 y;C 272 100 y;C 160 166 y;P 100 46 a;R 114 40 148 34;X 160 94 boucle_100-150_m;X 160 112 contrat_:_X_tours_en_Y_min"
          },
          {
            "titre": "La course d'obstacles",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "Lattes, mini-haies, coupelles",
            "deroulement": "Parcours chronométré. 3 passages, meilleur retenu.",
            "regles": "Ne pas renverser. Garder sa vitesse.",
            "variantes": "Modifier l'ordre. Relais.",
            "schema": "T;L 30 24 30 176;P 20 100 a;HU 70 100;HU 104 100;C 146 76 y;C 172 124 y;C 198 76 y;C 224 124 y;LAT 262 100;LAT 284 100;RP 34,100 136,100 146,94 160,104 172,110 186,98 198,92 212,104 224,110 240,100 304,100;X 87 132 mini-haies;X 185 152 slalom;X 273 132 lattes"
          }
        ]
      },
      {
        "id": "c2-saut",
        "nom": "Sauter",
        "type": "Athlétisme",
        "icone": "jump",
        "activites": [
          {
            "titre": "Le saut de la grenouille",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Zones, décamètre",
            "deroulement": "3 bonds pieds joints. Mesurer et comparer.",
            "regles": "Pieds joints. 3 essais. Genoux fléchis.",
            "variantes": "5 bonds. Cloche-pied. Alterner.",
            "schema": "T;Z 20 70 34 60 s Appel;P 36 100 a;J 50 96 102 96;J 102 96 154 96;J 154 96 206 96;C 210 112 y;X 128 142 3_bonds_pieds_joints"
          },
          {
            "titre": "Saute la rivière !",
            "duree": 8,
            "lieu": "Cour",
            "materiel": "Craie ou cordes",
            "deroulement": "Rivière qu'on élargit. Éliminé si on touche l'eau.",
            "regles": "Avec ou sans élan.",
            "variantes": "Cônes dans la rivière. Cloche-pied.",
            "schema": "T;POLY w 146,14 174,14 204,186 116,186;P 100 50 a;J 108 48 182 48;P 88 150 a;J 96 148 216 148;X 262 100 la_rivière|s'élargit"
          },
          {
            "titre": "La corde à sauter",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "1 corde/élève",
            "deroulement": "Pieds joints, alternés, croisés, en courant. Défis chronométrés.",
            "regles": "Tourner les poignets. Pointes des pieds.",
            "variantes": "Corde à 2. Défis musicaux. Record.",
            "schema": "F 160 184 rope a 1.4;X 58 60 pieds_joints;X 58 100 pieds_alternés;X 58 140 pieds_croisés;X 262 80 tourner|les_poignets;X 262 130 sur_la_pointe|des_pieds"
          },
          {
            "titre": "Défions-nous !",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Plots, cerceaux, bancs",
            "deroulement": "Ateliers : loin, haut, contrebas, multi-bonds. Rotation 3 min.",
            "regles": "Sécurité. Réception amortie.",
            "variantes": "Créer son défi. Combiner sauts et courses.",
            "schema": "Z 14 14 144 84 s Loin;Z 162 14 144 84 w Haut;Z 14 102 144 84 g Contrebas;Z 162 102 144 84 y Multi-bonds;P 34 70 a;J 46 66 136 66;U 254 46 254 90;P 196 74 a;J 208 70 298 70;BENCH 26 136 44;P 48 128 a;J 72 132 122 170;P 176 164 a;J 188 160 224 160;J 224 160 260 160;J 260 160 296 160"
          }
        ]
      },
      {
        "id": "c2-lanc",
        "nom": "Lancer",
        "type": "Athlétisme",
        "icone": "throw",
        "activites": [
          {
            "titre": "Le lancer de précision",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Balles, cerceaux",
            "deroulement": "Cibles à 3, 5, 7 m. Points selon distance et précision.",
            "regles": "Derrière la ligne. Alterner bras. 5 lancers.",
            "variantes": "Cibles verticales. En mouvement.",
            "schema": "T;L 46 20 46 180;P 30 100 a;H 110 60;H 180 100;H 250 140;J 46 96 108 62;X 110 36 3_m;X 180 76 5_m;X 250 116 7_m;X 160 178 alterner_main_droite_/_main_gauche"
          },
          {
            "titre": "Vortex / Lancer loin",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "Vortex, zones marquées",
            "deroulement": "Couloir. Vert 5m=1, bleu 8m=2, rouge 12m+=3.",
            "regles": "Élan 3 pas. Dans le couloir. 3 essais.",
            "variantes": "Varier les objets. En rotation.",
            "schema": "T;L 40 20 40 180;Z 90 46 62 108 g 1_pt;Z 152 46 70 108 w 2_pts;Z 222 46 84 108 r 3_pts;P 26 100 a;J 40 104 262 104 26;X 120 170 5_m;X 186 170 8_m;X 264 170 12_m_et_+;X 26 72 élan"
          },
          {
            "titre": "Dans le mille !",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Balles, cible murale",
            "deroulement": "Cible au mur (3 cercles). Centre=3, milieu=2, ext=1. 5 balles.",
            "regles": "4-5 m. Bras cassé.",
            "variantes": "Éloigner. Cibles multiples.",
            "schema": "T;Z 292 14 14 172 s;K 268 100 34;P 76 100 a;J 88 96 258 96;X 76 130 4-5_m;X 268 150 3_/_2_/_1_pt"
          },
          {
            "titre": "Le biathlon",
            "duree": 15,
            "lieu": "Cour",
            "materiel": "Plots, balles, cerceaux",
            "deroulement": "Course + lancer. 1 tour puis 2 lancers. Raté = pénalité.",
            "regles": "Enchaîner. Viser calmement.",
            "variantes": "Augmenter distance. Réduire cibles. Relais.",
            "schema": "T;Z 14 70 48 60 s Relais;P 38 104 a;O 140 100 66 56;C 140 44 y;C 206 100 y;C 140 156 y;C 74 100 y;L 238 24 238 176;H 282 70;H 282 130;J 238 96 280 72;X 278 104 2_lancers;X 140 104 1_tour"
          },
          {
            "titre": "Le jeu de pétanque",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Balles lestées, cochonnet",
            "deroulement": "Par 2 : lancer près du cochonnet à 5-6 m. Plus proche marque.",
            "regles": "Par-dessous. Derrière la ligne.",
            "variantes": "Varier distance. 3 vs 3. Obstacles.",
            "schema": "T;L 40 20 40 180;P 26 76 a;P 26 124 b;CO 232 100;B 218 92 a;B 246 112 b;B 240 86 a;J 40 74 216 90;X 232 140 cochonnet_à_5-6_m"
          }
        ]
      },
      {
        "id": "c2-coll",
        "nom": "Jeux collectifs",
        "type": "Coopération",
        "icone": "team",
        "activites": [
          {
            "titre": "La balle au capitaine",
            "duree": 15,
            "lieu": "Cour",
            "materiel": "Ballon mousse, chasubles",
            "deroulement": "2 équipes. Passes vers le capitaine dans sa zone. Il ne bouge pas.",
            "regles": "Pas de marche. Pas de contact. Tombé = changement.",
            "variantes": "2 capitaines. Zone plus petite. 3 s max.",
            "schema": "T;Z 14 60 36 80 b;Z 270 60 36 80 a;P 32 100 b C;P 288 100 a C;P 90 60 a;P 150 112 a;P 222 68 a;P 120 146 b;P 190 52 b;P 244 132 b;B 100 52;S 98 64 144 106;S 160 108 214 74;S 232 72 278 94"
          },
          {
            "titre": "L'horloge",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "1 ballon, plots",
            "deroulement": "Cercle fait des passes en comptant. L'autre court en relais. Comparer.",
            "regles": "Tombé = recommencer. Tour complet.",
            "variantes": "Passes rebond. 2 tours.",
            "schema": "T;O 160 100 76 76;RING 160 100 38 6 a;S 166 66 188 78;S 196 88 196 112;S 188 124 166 134;P 236 100 b;X 160 104 1,_2,_3…;X 274 168 le_coureur|fait_le_tour"
          },
          {
            "titre": "Poules, renards, vipères",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "3 couleurs chasubles",
            "deroulement": "Poules>vipères, vipères>renards, renards>poules. Touché = prisonnier.",
            "regles": "Délivrance par coéquipier.",
            "variantes": "Réduire terrain. Ajouter un docteur.",
            "schema": "T;Z 14 14 70 56 a Poules;Z 236 14 70 56 b Renards;Z 125 138 70 48 n Vipères;P 56 104 a;P 104 92 a;P 214 96 b;P 262 112 b;P 140 116 n;P 186 124 n;R 68 108 128 116;R 196 120 252 116;R 202 92 118 90;X 160 40 poule_>_vipère_>_renard_>_poule"
          },
          {
            "titre": "Béret-ballon",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "1 ballon, cerceaux",
            "deroulement": "2 équipes numérotées. Appel : courir récupérer le ballon et ramener.",
            "regles": "Pas de contact. Premier marque.",
            "variantes": "2 numéros. Dribble obligatoire.",
            "schema": "T;P 40 40 a 1;P 40 80 a 2;P 40 120 a 3;P 40 160 a 4;P 280 40 b 4;P 280 80 b 3;P 280 120 b 2;P 280 160 b 1;H 160 100;B 160 100;R 54 118 146 104;R 266 82 174 96;X 160 140 «_3_!_»"
          },
          {
            "titre": "Ballon-château",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "Ballons mousse, quilles",
            "deroulement": "2 équipes protègent leurs quilles et attaquent celles de l'adversaire.",
            "regles": "Par-dessous ou 2 mains. Pas de franchissement.",
            "variantes": "Plusieurs châteaux. Un gardien.",
            "schema": "T;L 160 14 160 186;Q 30 70;Q 30 100;Q 30 130;Q 290 70;Q 290 100;Q 290 130;P 80 60 a;P 110 140 a;P 210 60 b;P 236 140 b;J 112 134 282 100;X 30 46 château;X 290 46 château"
          },
          {
            "titre": "La passe à 5",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Ballon, chasubles",
            "deroulement": "5 passes consécutives = 1 point.",
            "regles": "Pas de marche. Pas d'arrachage. Tombé = changement.",
            "variantes": "10 passes. Passe à tous.",
            "schema": "T;P 60 60 a 1;P 130 40 a 2;P 200 70 a 3;P 160 140 a 4;P 260 140 a 5;S 72 58 118 42;S 142 44 188 66;S 196 82 166 128;S 174 142 246 142;P 112 104 b;P 226 104 b;P 70 140 b"
          }
        ]
      },
      {
        "id": "c2-danse",
        "nom": "Danse & Cirque",
        "type": "Expression",
        "icone": "star",
        "activites": [
          {
            "titre": "Le banc de poissons",
            "duree": 10,
            "lieu": "Salle",
            "materiel": "Musique aquatique",
            "deroulement": "Banc de poissons suit le leader. Rotation 30 s.",
            "regles": "Rester groupés. Mouvements fluides.",
            "variantes": "Requin disperseur. 2 bancs croisés.",
            "schema": "T;P 210 70 c;P 188 58 a;P 190 84 a;P 168 70 a;P 166 96 a;P 146 82 a;P 144 108 a;P 168 46 a;RP 224,70 262,62 288,92 272,134;X 222 44 le_leader"
          },
          {
            "titre": "Le cercle de danse",
            "duree": 10,
            "lieu": "Salle/Cour",
            "materiel": "Musique variée",
            "deroulement": "En cercle, chaque élève propose 4 temps au centre que tous reproduisent.",
            "regles": "Tous passent. Pas de moquerie.",
            "variantes": "Par 2 au centre. Thème imposé.",
            "schema": "T;RING 160 104 62 8 a;P 160 104 b;X 160 26 chacun_son_tour_au_centre_:_4_temps"
          },
          {
            "titre": "Le jeu du miroir",
            "duree": 8,
            "lieu": "Salle",
            "materiel": "Musique douce",
            "deroulement": "Par 2 face à face. Meneur + miroir. Lent et simultané.",
            "regles": "Fluides. Changer 1min30.",
            "variantes": "Miroir inverse. Sans musique.",
            "schema": "T;L 160 20 160 180;F 116 174 statue a 1;F 204 174 statue b 1 f;X 116 36 meneur;X 204 36 miroir"
          },
          {
            "titre": "Le ruban fou",
            "duree": 10,
            "lieu": "Salle",
            "materiel": "Rubans ou bandes de tissu",
            "deroulement": "Spirales, serpentins, cercles, vagues. Créer 4 figures.",
            "regles": "Ruban en mouvement. Occuper l'espace.",
            "variantes": "Par 2 miroir. Chorégraphie groupe.",
            "schema": "T;F 112 178 up a 1.1;WAVE 140 44 298 62 a;WAVE 140 96 298 124 y;X 222 168 spirales,_serpentins,_vagues"
          },
          {
            "titre": "Jongle, jongle !",
            "duree": 10,
            "lieu": "Cour/Salle",
            "materiel": "Foulards, balles",
            "deroulement": "1 foulard, puis 2, puis essayer avec des balles.",
            "regles": "Foulards d'abord. Hauteur yeux.",
            "variantes": "En marchant. Par 2. Spectacle.",
            "schema": "F 160 186 stand a 1.2;J 143 138 177 138 70;B 152 82 y;B 172 96 r;X 160 26 1_foulard_→_2_foulards_→_balles"
          },
          {
            "titre": "Écoute et bouge",
            "duree": 10,
            "lieu": "Salle/Classe",
            "materiel": "Musiques variées",
            "deroulement": "Adapter ses mouvements : lent, rapide, lourd, léger.",
            "regles": "Tout l'espace. Écouter les changements.",
            "variantes": "Figer à l'arrêt. Chorégraphie.",
            "schema": "Z 14 14 144 84 w Lent;Z 162 14 144 84 r Rapide;Z 14 102 144 84 n Lourd;Z 162 102 144 84 y Léger;F 86 94 up a .52;F 234 94 run a .52;F 86 182 crouch a .62;F 234 182 jump a .52"
          }
        ]
      },
      {
        "id": "c2-bien",
        "nom": "Yoga & Respiration",
        "type": "Bien-être",
        "icone": "butterfly",
        "activites": [
          {
            "titre": "Salutation au soleil simplifiée",
            "duree": 8,
            "lieu": "Classe/Salle",
            "materiel": "Tapis",
            "deroulement": "Debout bras levés → pencher → mains sol → planche → cobra → chien → remonter → debout.",
            "regles": "1 respiration par posture. 3 fois.",
            "variantes": "Ajouter des postures. Histoire guidée.",
            "schema": "SEQ up,fold,plank,cobra,dog,up a;X 160 30 1_respiration_par_posture"
          },
          {
            "titre": "La respiration carrée",
            "duree": 5,
            "lieu": "Classe",
            "materiel": "Aucun",
            "deroulement": "Inspirer 4 s → retenir 4 s → expirer 4 s → retenir 4 s. Dessiner un carré dans l'air.",
            "regles": "Dos droit. Yeux fermés. 4-6 cycles.",
            "variantes": "Triangle. Augmenter à 5 s.",
            "schema": "SQB 4"
          },
          {
            "titre": "Les postures d'animaux",
            "duree": 10,
            "lieu": "Salle/Classe",
            "materiel": "Images, tapis",
            "deroulement": "Chat, chien tête en bas, cobra, grenouille, papillon, aigle, flamant.",
            "regles": "5 respirations par posture. Transitions lentes.",
            "variantes": "Histoire avec les animaux. Deviner.",
            "schema": "SEQ cat,dog,cobra,butterfly,tree a chat,chien,cobra,papillon,arbre"
          },
          {
            "titre": "La relaxation guidée",
            "duree": 8,
            "lieu": "Classe",
            "materiel": "Musique douce",
            "deroulement": "Contracter pieds, relâcher… jambes… ventre… mains… épaules… visage.",
            "regles": "Position confortable. Silence.",
            "variantes": "Visualisation. Balle de respiration.",
            "schema": "F 160 132 lie a 2;R 232 160 92 160;X 160 182 pieds_→_jambes_→_ventre_→_épaules_→_visage;X 160 60 contracter…_puis_relâcher"
          },
          {
            "titre": "Le souffle du dragon",
            "duree": 5,
            "lieu": "Classe",
            "materiel": "Aucun",
            "deroulement": "Debout, inspirer bras levés, expirer fortement en se penchant.",
            "regles": "Puissant et sonore. 5-8 fois.",
            "variantes": "Intensité variable. Bruit « haaa ! ».",
            "schema": "F 80 172 up a 1;R 118 112 150 112;F 206 172 lean a 1.1 f;S 248 108 300 100;S 248 118 300 128;X 80 190 inspire_bras_levés;X 222 190 expire_fort_«_haaa_!_»"
          },
          {
            "titre": "L'arbre enraciné",
            "duree": 5,
            "lieu": "Classe/Cour",
            "materiel": "Aucun",
            "deroulement": "Sur un pied, l'autre sur cheville, bras levés. 15-30 s chaque côté.",
            "regles": "Fixer un point. Respirer.",
            "variantes": "Yeux fermés. Se balancer. Par 2.",
            "schema": "F 120 182 tree a 1.1;S 132 100 278 100;CO 288 100;X 240 86 fixer_un_point;X 244 132 15-30_s|chaque_côté"
          }
        ]
      },
      {
        "id": "c2-gym",
        "nom": "Équilibre & Gym",
        "type": "Gymnastique",
        "icone": "tree",
        "activites": [
          {
            "titre": "Les figures imposées",
            "duree": 10,
            "lieu": "Salle",
            "materiel": "Tapis, fiches",
            "deroulement": "Planche, chandelle, pont, roulade. Par 2 : un fait, un valide.",
            "regles": "Surface souple. Tenir 3 s.",
            "variantes": "Enchaînement. Nouvelles figures.",
            "schema": "SEQ plank,candle,bridge,roll a planche,chandelle,pont,roulade"
          },
          {
            "titre": "Le parcours gymnique",
            "duree": 15,
            "lieu": "Salle",
            "materiel": "Bancs, tapis, cordes",
            "deroulement": "Roulade → banc → saut contrebas → quadrupédie.",
            "regles": "Un par atelier. Pare à la roulade.",
            "variantes": "Chrono. Qualité > vitesse.",
            "schema": "T;Z 18 124 56 32 r Roulade;BENCH 92 136 76;Z 182 124 44 32 r;Z 244 118 60 44 s;U 244 128 304 128;R 74 140 90 140;J 166 128 200 134;R 226 140 244 140;X 46 172 roulade;X 130 172 banc;X 204 172 saut;X 274 172 quadrupédie;X 160 40 enchaîner_les_4_ateliers"
          },
          {
            "titre": "Les acrobates sur une ligne",
            "duree": 10,
            "lieu": "Salle/Cour",
            "materiel": "Ligne au sol",
            "deroulement": "Demi-pointes, talon-pointe, reculons, pas chassés, accroupi.",
            "regles": "Ne pas sortir. Enchaîner.",
            "variantes": "Ligne courbe. Yeux bandés + guide.",
            "schema": "T;U 20 146 300 146;F 60 144 stand a .6;F 130 144 up a .6;F 200 144 statue a .6;F 268 144 crouch a .6;X 60 170 demi-pointes;X 130 170 talon-pointe;X 200 170 à_reculons;X 268 170 accroupi"
          }
        ]
      },
      {
        "id": "c2-pause",
        "nom": "Pauses actives",
        "type": "En classe",
        "icone": "squat",
        "activites": [
          {
            "titre": "Le calcul mouvementé",
            "duree": 8,
            "lieu": "Classe",
            "materiel": "Aucun",
            "deroulement": "Pair = sauts, impair = flexions, multiple de 5 = tourner.",
            "regles": "À côté de sa chaise. Max 10.",
            "variantes": "Tables. Conjugaison. Anglais.",
            "schema": "Z 40 16 240 66 k;X 160 42 3_+_4_=_7 w;X 160 66 7_est_impair w;F 70 190 crouch a .8;F 160 190 jump a .7;F 250 190 star a .7;X 70 112 impair_:_flexions;X 160 106 pair_:_sauts;X 250 106 ×_5_:_tourner"
          },
          {
            "titre": "Jacques a dit sportif",
            "duree": 8,
            "lieu": "Classe",
            "materiel": "Aucun",
            "deroulement": "« Jacques a dit 5 flexions ». Sans « Jacques a dit » = immobile.",
            "regles": "Celui qui se trompe s'assoit.",
            "variantes": "Élève = Jacques. Postures yoga.",
            "schema": "DESK 70 70;DESK 160 70;DESK 250 70;DESK 70 146;DESK 160 146;DESK 250 146;F 102 92 star a .42;F 192 92 star a .42;F 282 92 star a .42;F 102 168 star a .42;F 192 168 star a .42;F 282 168 stand b .42;X 160 24 «_Jacques_a_dit_:_5_sauts_!_»"
          },
          {
            "titre": "Le morpion sportif",
            "duree": 10,
            "lieu": "Cour/Classe",
            "materiel": "Cerceaux 3×3",
            "deroulement": "2 équipes au morpion. Courir et placer sa coupelle.",
            "regles": "Un à la fois.",
            "variantes": "Grille 4×4. Défi physique avant.",
            "schema": "T;L 70 20 70 180;H 200 60;H 240 60;H 280 60;H 200 100;H 240 100;H 280 100;H 200 140;H 240 140;H 280 140;B 200 60 a;B 240 100 a;B 240 60 b;B 280 100 b;P 40 70 a;P 26 70 a;P 40 130 b;P 26 130 b;R 54 74 266 136"
          },
          {
            "titre": "Les cartes à bouger",
            "duree": 10,
            "lieu": "Classe",
            "materiel": "Cartes illustrées",
            "deroulement": "Tirer une carte (exercice + répétitions). Enchaîner 5-8 cartes.",
            "regles": "Bien réaliser chaque mouvement.",
            "variantes": "Créer ses cartes. Tirer au dé.",
            "schema": "CARD 70 60 10_sauts;CARD 160 60 5_squats;CARD 250 60 20_s|gainage;CARD 70 140 10_montées|de_genoux;CARD 160 140 équilibre|10_s;CARD 250 140 tirer_une|carte_!"
          },
          {
            "titre": "La chaise invisible",
            "duree": 5,
            "lieu": "Classe",
            "materiel": "Mur",
            "deroulement": "Dos au mur, position assise. Tenir le plus longtemps. Record.",
            "regles": "Dos plaqué. Genoux 90°.",
            "variantes": "Extensions bras. Par 2. Concours.",
            "schema": "F 132 182 squat a 1.45;X 232 110 genoux_à_90°;X 232 132 dos_plaqué_au_mur;X 232 154 record_au_chrono"
          }
        ]
      },
      {
        "id": "c2-orient",
        "nom": "Orientation",
        "type": "Pleine nature",
        "icone": "flag",
        "activites": [
          {
            "titre": "Le damier d'orientation",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "Grille 5×5, cartes",
            "deroulement": "Symboles dans les cases. Se rendre aux bonnes cases en mémorisant.",
            "regles": "Ne pas parler. Mémoriser.",
            "variantes": "Grille plus grande. Par 2.",
            "schema": "T;GRID 106 20 5 32;RP 122,164 122,132 186,132 186,68 250,68 250,36;CARD 54 100 fiche|à_mémoriser 76 46"
          },
          {
            "titre": "La course aux balises",
            "duree": 15,
            "lieu": "Cour/Abords",
            "materiel": "Balises, plan, crayons",
            "deroulement": "Par 2-3, retrouver les balises avec le plan. Reporter les codes.",
            "regles": "Dans la zone. Ne pas déplacer. 10 min.",
            "variantes": "Ordre imposé. Indices. Énigmes.",
            "schema": "T;Z 24 24 90 50 n École;Z 206 118 84 58 g Jardin;FL 160 40;FL 282 52;FL 60 150;FL 150 156;FL 250 90;P 130 100 a;P 148 106 a;S 138 94 156 58;S 150 116 152 140"
          }
        ]
      }
    ]
  },
  {
    "id": "c3",
    "nom": "Cycle 3",
    "niveaux": "CM1 — CM2 — 6e",
    "intro": "Réaliser des efforts et enchaîner des actions motrices. Respecter les règles et exercer des responsabilités.",
    "familles": [
      {
        "id": "c3-athle",
        "nom": "Athlétisme",
        "type": "Performance",
        "icone": "run",
        "activites": [
          {
            "titre": "Le multi-bond",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "Zone de saut, décamètre",
            "deroulement": "5 bonds enchaînés le plus loin possible.",
            "regles": "Derrière la ligne. Sans arrêt. 3 essais.",
            "variantes": "3 ou 7 bonds. Alterner pieds.",
            "schema": "T;L 30 20 30 180;P 18 100 a;J 30 96 76 96;J 76 96 122 96;J 122 96 166 96;J 166 96 208 96;J 208 96 250 96;C 254 116 y;X 53 70 1;X 99 70 2;X 144 70 3;X 187 70 4;X 229 70 5;X 140 140 cloche-pied_+_foulées_bondissantes"
          },
          {
            "titre": "Le relais 4×30m",
            "duree": 15,
            "lieu": "Cour",
            "materiel": "Plots, témoins, chrono",
            "deroulement": "Équipes de 4. Transmission dans une zone de 10m.",
            "regles": "Main tendue, paume en haut.",
            "variantes": "4×20m, 4×40m. Virage.",
            "schema": "T;Z 76 70 28 60 y;Z 160 70 28 60 y;Z 244 70 28 60 y;P 22 100 a 1;P 84 100 a 2;P 168 100 a 3;P 252 100 a 4;R 34 100 74 100;R 96 100 160 100;R 180 100 244 100;R 264 100 302 100;X 90 60 zone_10_m;X 174 60 zone_10_m;X 258 60 zone_10_m;X 160 152 30_m_par_coureur"
          },
          {
            "titre": "La course contrat",
            "duree": 15,
            "lieu": "Cour",
            "materiel": "Boucle, chrono, fiches",
            "deroulement": "Contrat distance/temps. Objectif : régularité.",
            "regles": "Pas de marche.",
            "variantes": "8-12 min. Binôme. Meneur.",
            "schema": "T;O 124 100 92 64;C 32 100 y;C 124 36 y;C 216 100 y;C 124 164 y;P 70 50 a;R 84 44 118 38;CARD 270 100 contrat|4_tours|en_6_min 74 60;X 124 104 allure_régulière"
          },
          {
            "titre": "Lancer de vortex",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "Vortex, zones",
            "deroulement": "Lancer loin avec élan dans un couloir.",
            "regles": "3 essais.",
            "variantes": "Précision. Main non dominante.",
            "schema": "T;L 40 20 40 180;Z 90 46 62 108 g 1_pt;Z 152 46 70 108 w 2_pts;Z 222 46 84 108 r 3_pts;P 26 100 a;J 40 104 262 104 26;X 120 170 5_m;X 186 170 8_m;X 264 170 12_m_et_+;X 26 72 élan"
          },
          {
            "titre": "Le triathlon 30 min",
            "duree": 15,
            "lieu": "Cour",
            "materiel": "Plots, sacs, corde",
            "deroulement": "3 × 5 min : endurance, lancers, corde à sauter.",
            "regles": "Enchaîner sans pause.",
            "variantes": "Modifier épreuves. Relais.",
            "schema": "Z 14 24 90 152 w 1._Endurance;Z 115 24 90 152 n 2._Lancers;Z 216 24 90 152 y 3._Corde;O 59 104 30 38;P 136 124 a;J 144 118 192 82;F 261 154 rope a .7;R 96 62 124 62;R 197 62 225 62;X 59 166 5_min;X 160 166 5_min;X 261 166 5_min"
          }
        ]
      },
      {
        "id": "c3-coll",
        "nom": "Jeux collectifs",
        "type": "Coopération",
        "icone": "team",
        "activites": [
          {
            "titre": "L'ultimate simplifié",
            "duree": 15,
            "lieu": "Cour",
            "materiel": "Frisbee, chasubles",
            "deroulement": "Progression par passes vers la zone d'en-but. Porteur immobile.",
            "regles": "Pas de contact. Comptage 5 s. Tombé = changement.",
            "variantes": "2 frisbees. Joker neutre.",
            "schema": "T;Z 14 14 40 172 s En-but;Z 266 14 40 172 s En-but;P 80 100 a;P 140 50 a;P 200 140 a;P 236 70 a;P 120 144 b;P 180 86 b;P 250 120 b;DISC 92 92;S 94 94 134 58;S 150 56 196 132;S 210 134 282 104;X 80 126 porteur_immobile"
          },
          {
            "titre": "La passe à 10",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Ballon, chasubles",
            "deroulement": "10 passes sans interception = 1 point.",
            "regles": "Pas de marche. Tombé = 0.",
            "variantes": "15 passes. À tous. Rebond.",
            "schema": "T;P 50 50 a 1;P 120 34 a 2;P 190 56 a 3;P 250 100 a 4;P 196 150 a 5;P 120 160 a 6;S 62 48 108 36;S 132 36 178 52;S 200 64 240 92;S 244 112 206 142;S 184 152 132 158;P 150 96 b;P 92 112 b;P 230 40 b;X 64 150 …_jusqu'à_10"
          },
          {
            "titre": "Le béret amélioré",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "Ballon, plots, chasubles",
            "deroulement": "2 équipes numérotées + consigne de déplacement.",
            "regles": "Pas de contact. Varier.",
            "variantes": "Calcul pour le numéro. Dribble.",
            "schema": "T;P 40 40 a 1;P 40 80 a 2;P 40 120 a 3;P 40 160 a 4;P 280 40 b 4;P 280 80 b 3;P 280 120 b 2;P 280 160 b 1;H 160 100;B 160 100;R 54 118 146 104;R 266 82 174 96;X 160 140 «_2_+_1,_en_crabe_!_»"
          },
          {
            "titre": "Balle aux prisonniers évoluée",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "2-3 ballons mousse",
            "deroulement": "Toucher pour emprisonner. Libérer par passe attrapée.",
            "regles": "Sous épaules. Attrapé = tireur éliminé.",
            "variantes": "Prison derrière. Rôles spéciaux.",
            "schema": "T;L 160 14 160 186;Z 14 14 40 172 n Prison;Z 266 14 40 172 n Prison;P 90 50 a;P 110 110 a;P 80 160 a;P 210 60 b;P 236 120 b;P 200 160 b;P 286 70 a;B 116 104;S 122 104 198 66;S 92 156 280 80"
          },
          {
            "titre": "Le jeu des 4 coins",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "4 plots",
            "deroulement": "4 aux coins, 1 au centre. Changer au signal. Le centre prend un coin.",
            "regles": "Obligation de changer. Pas de retour.",
            "variantes": "5 coins, 2 au centre.",
            "schema": "T;C 50 40 y;C 270 40 y;C 50 160 y;C 270 160 y;P 66 50 a;P 254 50 a;P 66 150 a;P 254 150 a;P 160 100 c;R 80 52 240 52;R 240 148 80 148;R 170 92 240 62;X 160 124 au_centre"
          }
        ]
      },
      {
        "id": "c3-danse",
        "nom": "Danse & Expression",
        "type": "Expression",
        "icone": "star",
        "activites": [
          {
            "titre": "La phrase dansée",
            "duree": 15,
            "lieu": "Salle",
            "materiel": "Musique variée",
            "deroulement": "Par 3-4 : 8 temps avec déplacement, figure au sol, saut, position finale.",
            "regles": "Synchronisation. Début/fin clairs.",
            "variantes": "Thème imposé. Combiner 2 groupes.",
            "schema": "Z 14 40 70 120 w 1-2|déplacement;Z 88 40 70 120 n 3-4|au_sol;Z 162 40 70 120 y 5-6|saut;Z 236 40 70 120 r 7-8|position_finale;F 49 148 run a .6;F 123 148 bridge a .55;F 197 148 jump a .55;F 271 148 statue a .6;X 160 26 une_phrase_de_8_temps"
          },
          {
            "titre": "Le flash mob",
            "duree": 15,
            "lieu": "Salle/Cour",
            "materiel": "Musique, enceinte",
            "deroulement": "Chorégraphie collective de 32 temps. Par groupes puis ensemble.",
            "regles": "Simples et répétitifs. Écouter.",
            "variantes": "Chaque groupe ajoute 8 temps. Costumes.",
            "schema": "Z 14 14 292 22 s Public;P 70 70 a;P 125 70 a;P 180 70 a;P 235 70 a;P 98 110 b;P 152 110 b;P 208 110 b;P 262 110 b;P 70 150 n;P 125 150 n;P 180 150 n;P 235 150 n;X 160 186 32_temps,_tous_ensemble"
          },
          {
            "titre": "Le mime collectif",
            "duree": 10,
            "lieu": "Salle/Classe",
            "materiel": "Cartes situations",
            "deroulement": "Par 4-5, mimer. Les autres devinent.",
            "regles": "Pas de parole. 2 min max.",
            "variantes": "Chaîne d'actions. 2 cartes. Fond sonore.",
            "schema": "Z 14 140 292 46 s Spectateurs;P 60 168 n;P 110 168 n;P 160 168 n;P 210 168 n;P 260 168 n;F 90 128 statue a .72;F 140 128 throw b .72;F 190 128 crouch a .72;F 240 128 up b .72;X 160 24 mimer_sans_parler_:_les_autres_devinent"
          },
          {
            "titre": "Le cercle rythmique",
            "duree": 10,
            "lieu": "Cour/Salle",
            "materiel": "Aucun",
            "deroulement": "Rythme corporel collectif : clap, cuisse, pied, doigts. Le rythme tourne.",
            "regles": "Écouter et reproduire.",
            "variantes": "Mouvements. Canon. Accélérer.",
            "schema": "RING 160 104 66 8 a h;X 160 98 clap_·_cuisse;X 160 114 pied_·_doigts;X 160 22 le_rythme_fait_le_tour_du_cercle"
          },
          {
            "titre": "Danses du monde",
            "duree": 15,
            "lieu": "Salle",
            "materiel": "Musiques du monde",
            "deroulement": "Samba, dabke, capoeira, danse africaine, scottish simplifiés.",
            "regles": "Respecter le rythme. Culture.",
            "variantes": "Fusion. Événement. Projet géo.",
            "schema": "RING 160 106 66 10 a h;X 160 106 ronde_:_pas_de_base;X 160 22 samba_·_capoeira_·_danses_africaines…"
          }
        ]
      },
      {
        "id": "c3-bien",
        "nom": "Yoga & Bien-être",
        "type": "Bien-être",
        "icone": "warrior",
        "activites": [
          {
            "titre": "Salutation complète",
            "duree": 10,
            "lieu": "Salle/Classe",
            "materiel": "Tapis",
            "deroulement": "Tadasana → Uttanasana → Planche → Chaturanga → Cobra → Chien → retour. 1 respiration = 1 mouvement.",
            "regles": "3-5 enchaînements.",
            "variantes": "Guerrier I et II. Yeux fermés.",
            "schema": "SEQ up,fold,plank,cobra,dog,fold,up a;X 160 30 1_respiration_=_1_mouvement"
          },
          {
            "titre": "Cohérence cardiaque",
            "duree": 5,
            "lieu": "Classe",
            "materiel": "Minuteur",
            "deroulement": "Inspirer 5 s, expirer 5 s, pendant 5 min.",
            "regles": "Assis, dos droit. Nez. Yeux fermés.",
            "variantes": "Inspirer 4, expirer 6. 3 fois/jour.",
            "schema": "W 5 0 5 0 24"
          },
          {
            "titre": "Le scan corporel",
            "duree": 8,
            "lieu": "Classe",
            "materiel": "Musique douce",
            "deroulement": "Attention à chaque partie du corps. Contracter 5 s puis relâcher.",
            "regles": "Silence. Suivre la voix.",
            "variantes": "Scanner rapide. Zones tension. Visualisation.",
            "schema": "F 160 124 lie a 2;R 232 152 92 152;X 160 180 des_pieds_à_la_tête;X 160 52 contracter_5_s,_puis_relâcher"
          },
          {
            "titre": "Les 5 sens pleine conscience",
            "duree": 8,
            "lieu": "Classe/Ext.",
            "materiel": "Aucun",
            "deroulement": "5 choses vues, 4 touchées, 3 entendues, 2 senties, 1 goûtée.",
            "regles": "Prendre son temps.",
            "variantes": "Extérieur. Yeux bandés. Journal.",
            "schema": "CARD 40 92 5|je_vois 54 60;CARD 100 92 4|je_touche 54 60;CARD 160 92 3|j'entends 54 60;CARD 220 92 2|je_sens 54 60;CARD 280 92 1|je_goûte 54 60;X 160 160 une_respiration_entre_chaque_sens"
          },
          {
            "titre": "Le guerrier et l'arbre",
            "duree": 8,
            "lieu": "Classe/Salle",
            "materiel": "Aucun",
            "deroulement": "Guerrier I, II, III + arbre, flamant. 3 respirations chaque côté.",
            "regles": "Regard fixe. Transitions lentes.",
            "variantes": "Enchaînement libre. Par 2. Yeux fermés.",
            "schema": "F 100 176 warrior a 1.2;F 236 176 tree b 1.2;X 100 30 guerrier;X 236 30 arbre;V 150 120 188 120"
          },
          {
            "titre": "Respiration arc-en-ciel",
            "duree": 5,
            "lieu": "Classe",
            "materiel": "Aucun",
            "deroulement": "Lever bras en arc en inspirant, descendre de l'autre côté en expirant.",
            "regles": "Fluide. 5-8 arcs.",
            "variantes": "Assis. Couleur par arc. Face à face.",
            "schema": "F 160 188 up a 1.1;ARC 160 104 84;X 160 22 tracer_un_arc-en-ciel_avec_les_bras;X 60 150 inspire;X 260 150 expire"
          }
        ]
      },
      {
        "id": "c3-renfo",
        "nom": "Renforcement",
        "type": "Condition physique",
        "icone": "plank",
        "activites": [
          {
            "titre": "Circuit training",
            "duree": 15,
            "lieu": "Cour",
            "materiel": "Plots, chrono",
            "deroulement": "6 ateliers × 1 min + 30 s récup. 2 tours.",
            "regles": "Maximum 1 min. Transition rapide.",
            "variantes": "Modifier exercices. Par 2. Musique.",
            "schema": "CARD 160 30 sauts 84 30;CARD 262 66 pompes_au_mur 84 30;CARD 262 134 gainage 84 30;CARD 160 170 montées_de|genoux 84 30;CARD 58 134 squats 84 30;CARD 58 66 course|sur_place 84 30;R 206 36 230 50;R 262 84 262 116;R 236 150 206 164;R 114 164 84 150;R 58 116 58 84;R 84 50 114 36;X 160 94 1_min_d'effort;X 160 110 30_s_de_récup.;X 160 126 2_tours"
          },
          {
            "titre": "Défi Tabata",
            "duree": 8,
            "lieu": "Classe/Cour",
            "materiel": "Chrono",
            "deroulement": "20 s effort + 10 s repos × 8.",
            "regles": "Max effort. Adapter intensité.",
            "variantes": "Par équipes. Chaque élève choisit.",
            "schema": "TAB"
          },
          {
            "titre": "Défi gainage",
            "duree": 5,
            "lieu": "Classe",
            "materiel": "Tapis optionnel",
            "deroulement": "Planche sur avant-bras. Record individuel et collectif.",
            "regles": "Corps aligné. Respirer.",
            "variantes": "Latéral. Dynamique. Par 2.",
            "schema": "F 150 140 plank a 1.8;X 160 182 corps_aligné,_on_respire;X 160 40 record_de_la_classe_(cumul)"
          },
          {
            "titre": "Les marelles sportives",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "Marelles au sol",
            "deroulement": "Consignes variées : pieds joints, cloche-pied, demi-tour, enchaîner 2.",
            "regles": "Pas sur les lignes. Fluidement.",
            "variantes": "À l'envers. Avec calculs.",
            "schema": "T;HOP 46 100;X 160 168 pieds_joints_·_cloche-pied_·_demi-tour;P 24 100 a"
          }
        ]
      },
      {
        "id": "c3-orient",
        "nom": "Orientation",
        "type": "Pleine nature",
        "icone": "flag",
        "activites": [
          {
            "titre": "Le parcours photo",
            "duree": 15,
            "lieu": "Cour/École",
            "materiel": "Photos, plan, feuille réponse",
            "deroulement": "Retrouver les lieux photographiés et positionner sur le plan. Par 2.",
            "regles": "1 pt par position correcte. 12 min.",
            "variantes": "Photos par les élèves. Indices.",
            "schema": "T;Z 24 24 90 50 n École;Z 200 116 90 60 g Jardin;CARD 252 50 photo_1 60 34;CARD 66 144 photo_2 60 34;CO 150 100;S 222 58 156 96;CO 246 140;S 98 144 238 142"
          },
          {
            "titre": "La course aux balises",
            "duree": 15,
            "lieu": "Cour/Abords",
            "materiel": "15 balises, plan, crayons",
            "deroulement": "Par 2-3, retrouver les balises avec le plan. Reporter les codes.",
            "regles": "Dans la zone. 10 min.",
            "variantes": "Étoile. Énigmes. Points différenciés.",
            "schema": "T;Z 24 24 90 50 n École;Z 206 118 84 58 g Jardin;FL 160 40;FL 282 52;FL 60 150;FL 150 156;FL 250 90;P 130 100 a;P 148 106 a;S 138 94 156 58;S 150 116 152 140;X 220 30 balise_=_un_code"
          }
        ]
      },
      {
        "id": "c3-corde",
        "nom": "Corde à sauter",
        "type": "Coordination",
        "icone": "rope",
        "activites": [
          {
            "titre": "Figures progressives",
            "duree": 10,
            "lieu": "Cour",
            "materiel": "1 corde/élève",
            "deroulement": "Pieds joints → alternés → croisés → double → courant → reculons.",
            "regles": "10 sauts consécutifs = niveau validé.",
            "variantes": "Chrono. Par 2. Enchaînement 30 s.",
            "schema": "F 160 186 rope a 1.35;X 54 44 1._pieds_joints;X 54 74 2._alternés;X 54 104 3._croisés;X 266 44 4._double_tour;X 266 74 5._en_courant;X 266 104 6._à_reculons"
          },
          {
            "titre": "Grande corde collective",
            "duree": 12,
            "lieu": "Cour",
            "materiel": "1 grande corde, 2 tourneurs",
            "deroulement": "Entrer un par un, 5 sauts, sortir. Puis à 2, à 3...",
            "regles": "Entrer côté descente. Centre.",
            "variantes": "En courant. Compter à 20. Réciter.",
            "schema": "T;E 160 100 118 44 a;P 40 100 b T;P 280 100 b T;P 150 100 a;P 172 100 a;R 112 168 146 116;X 222 170 entrer_côté_descente;X 160 40 tourneurs_aux_extrémités"
          }
        ]
      }
    ]
  }
];
