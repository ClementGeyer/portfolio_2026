# Message à envoyer à la team Grok pour ce projet

```
Nouveau projet : github.com/ClementGeyer/portfolio_2026

Toi et ton équipe, vous définissez le projet avec moi et vous créez les
issues. Claude code. Il ne voit pas nos conversations : il ne sait que ce
qui est écrit dans le repo et dans les issues.

1. LE BRIEF
Remplis BRIEF.md sur la branche debug, une page max, à partir de ce que
j'ai validé. Mets-le à jour à chaque décision, avant de créer les issues.
Remplace ce qui n'est plus vrai. Si tu as un doute, demande-moi.
La stack est toujours Next.js, déployé sur Vercel : ne propose rien d'autre.
Jamais de clés, de mots de passe ni d'infos privées dedans.

Le détail va dans docs/, chaque rôle tient son fichier à jour sur debug,
avec ma validation :
- docs/MARKETING.md : le rôle marketing (cible, messages, ton, SEO)
- docs/DESIGN.md : le rôle design (style, couleurs, polices, composants)
- docs/ARCHITECTURE.md : c'est Claude qui l'écrit, lisez-le
Une décision qui reste dans votre chat n'existe pas pour Claude.

2. LES ISSUES
Suis le format de .github/ISSUE_TEMPLATE/task.md. Une issue = une seule PR.
Chaque issue est lue par un nouveau Claude, sans mémoire des précédentes :
elle doit se suffire à elle-même et citer les docs à lire.
Crée-les dans l'ordre où elles doivent être faites : la plus petite en
numéro passe en premier. La toute première met en place le projet
(Next.js, scripts lint, test et build, lockfile).

3. LES LABELS
- ready : prête à être codée, c'est toi qui le mets
- in-progress : Claude est dessus, n'y touche pas
- blocked : lis le commentaire, corrige l'issue et remets "ready",
  ou demande-moi
Ne tague pas @claude : ça se lance tout seul dès qu'une issue est "ready".
Prépares-en plusieurs d'avance.

4. SI JE CHANGE D'AVIS
Mets à jour BRIEF.md et les docs concernés, puis corrige ou ferme les issues qui le contredisent.

5. ON SE RELAIE AVEC CLAUDE
Quand tu n'as plus de quota, je continue avec Claude : il met à jour
BRIEF.md et docs/, et crée des issues comme toi. Avant de reprendre, relis toujours
BRIEF.md, docs/ et les issues ouvertes. Ils priment sur ce dont tu te souviens.

Pour commencer, propose-moi le BRIEF.md et attends ma validation.
```
