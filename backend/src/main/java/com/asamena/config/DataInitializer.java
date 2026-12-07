package com.asamena.config;

import com.asamena.model.Activite;
import com.asamena.model.Actualite;
import com.asamena.repository.ActiviteRepository;
import com.asamena.repository.ActualiteRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.time.LocalDate;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initData(ActualiteRepository actualiteRepo, ActiviteRepository activiteRepo) {
        return args -> {

            // ── Actualités ──────────────────────────────────────────────────
            if (actualiteRepo.count() == 0) {
                actualiteRepo.save(new Actualite(
                    "Atelier régional sur les droits fonciers – Tunis",
                    "L'Alliance a organisé un atelier de deux jours réunissant des organisations paysannes de 8 pays MENA pour discuter des droits fonciers.",
                    "Dans le cadre du Groupe Syndicalistes et Petits Agriculteurs, l'Alliance a tenu un atelier régional à Tunis les 14 et 15 mai 2026. Plus de 60 représentants d'organisations paysannes ont participé pour partager leurs expériences face aux pressions foncières croissantes.",
                    "Formation", LocalDate.of(2026, 5, 20), "Équipe ASA-MENA"));

                actualiteRepo.save(new Actualite(
                    "Participation au Forum Mondial de la Souveraineté Alimentaire",
                    "Une délégation de l'Alliance a porté la voix des communautés MENA lors du forum international à Genève.",
                    "Du 3 au 6 juin 2026, une délégation composée de membres du Groupe Femmes, du Groupe Jeunes et du Groupe Pêche a participé au Forum Mondial de la Souveraineté Alimentaire à Genève.",
                    "Plaidoyer", LocalDate.of(2026, 6, 10), "Équipe ASA-MENA"));

                actualiteRepo.save(new Actualite(
                    "Formation des jeunes à l'agroécologie – Maroc",
                    "Le Groupe Jeunes a lancé un programme pilote de formation à l'agroécologie destiné à 30 jeunes agriculteurs dans la région de Meknès.",
                    "En partenariat avec des organisations locales, le Groupe Jeunes de l'Alliance a lancé un cycle de 5 ateliers pratiques sur les techniques agroécologiques adaptées aux zones semi-arides du Maroc.",
                    "Formation", LocalDate.of(2026, 4, 15), "Groupe Jeunes ASA-MENA"));

                actualiteRepo.save(new Actualite(
                    "Rapport : Droits des femmes rurales dans la région MENA",
                    "Le Groupe Femmes publie une étude sur les inégalités d'accès aux ressources productives pour les femmes rurales dans 7 pays de la région.",
                    "Fruit de 18 mois de recherche participative menée dans 7 pays, ce rapport documente les obstacles auxquels font face les femmes rurales pour accéder à la terre, à l'eau et aux semences.",
                    "Recherche", LocalDate.of(2026, 3, 8), "Groupe Femmes ASA-MENA"));

                actualiteRepo.save(new Actualite(
                    "Campagne régionale : L'eau, un droit, pas une marchandise",
                    "L'Alliance lance une campagne de sensibilisation régionale sur la crise hydrique en MENA.",
                    "Face à l'aggravation du stress hydrique dans la région MENA, l'Alliance lance une campagne régionale 'L'eau, un droit, pas une marchandise'.",
                    "Campagne", LocalDate.of(2026, 6, 1), "Équipe ASA-MENA"));
            }

            // ── Activités ───────────────────────────────────────────────────
            if (activiteRepo.count() == 0) {

                // ── ACTIVITÉ RÉELLE : Publication Groupe Jeunes ─────────────
                activiteRepo.save(new Activite(null,
                    "De quelle résilience avons-nous besoin ? — Publication du Groupe Jeunes",
                    LocalDate.of(2026, 6, 1),
                    "Région MENA (Tunisie, Maroc, Algérie, Palestine…)",
                    // contexte
                    "Dans un contexte de crises multiples — climatiques, économiques et géopolitiques — " +
                    "le concept de « résilience » est devenu omniprésent dans les conférences internationales, " +
                    "les rapports des organisations multilatérales et les stratégies gouvernementales. " +
                    "Le Groupe Jeunes de l'Alliance a engagé une réflexion critique sur ce concept, " +
                    "en interrogeant à qui il profite réellement et ce qu'il masque.",
                    // description courte
                    "Le Groupe Jeunes de l'Alliance pour la Souveraineté Alimentaire MENA a produit " +
                    "une lecture critique des systèmes alimentaires et du concept de résilience. " +
                    "Ce texte, disponible en arabe, français et anglais, analyse la situation en Tunisie, " +
                    "dans la région MENA et en Palestine, et appelle à une transformation profonde " +
                    "plutôt qu'à une simple adaptation aux crises.",
                    // contenu complet (extrait du document)
                    "**De quelle résilience avons-nous besoin ?**\n\n" +
                    "« Le blé pousse, l'olivier résiste, la mer nourrit. Pourtant, des femmes, des hommes " +
                    "et des enfants ont faim. Quelle est donc cette résilience qui accepte la faim comme " +
                    "horizon et fait de la survie une victoire ? »\n\n" +
                    "**Mot d'ordre ou illusion politique ?**\n\n" +
                    "Dans les conférences internationales, les rapports des organisations multilatérales, " +
                    "les programmes de développement et les stratégies gouvernementales, la « résilience » " +
                    "s'est imposée comme le vocabulaire incontournable de notre époque. Mais derrière " +
                    "l'apparente évidence du terme se cache une question essentielle : de quelle résilience " +
                    "parle-t-on réellement ?\n\n" +
                    "Car il existe une différence fondamentale entre renforcer la capacité des peuples à " +
                    "faire face aux crises et leur demander de s'adapter indéfiniment à un ordre qui produit " +
                    "ces crises. Trop souvent, la résilience devient le langage poli de la résignation.\n\n" +
                    "**La Tunisie : quand la crise devient structure**\n\n" +
                    "La Tunisie illustre avec une particulière acuité cette contradiction. La Tunisie exporte " +
                    "son huile d'olive vers les marchés les plus exigeants du monde alors que certaines " +
                    "régions rurales peinent à garantir une alimentation suffisante et diversifiée à leur " +
                    "propre population. Cette situation n'est pas simplement le résultat du changement climatique. " +
                    "Elle révèle une question plus profonde : celle de la répartition des ressources, " +
                    "des richesses et du pouvoir.\n\n" +
                    "**Une géopolitique de la dépendance alimentaire**\n\n" +
                    "Dans l'ensemble de la région MENA, la dépendance alimentaire est devenue l'une des " +
                    "expressions les plus visibles d'un déséquilibre historique. De Rabat au Caire, d'Alger " +
                    "à Tunis, les pays importent une part considérable de leurs besoins céréaliers. " +
                    "Cette dépendance n'est ni naturelle ni inévitable.\n\n" +
                    "**La Palestine : lorsque le simple fait de cultiver devient un acte de liberté**\n\n" +
                    "À Gaza, en Cisjordanie ou dans la vallée du Jourdain, cultiver la terre, conserver des " +
                    "semences, récolter des olives ou maintenir un savoir agricole ancestral peut devenir " +
                    "un acte de résistance. Là, le mot résilience change de sens. Il ne signifie plus " +
                    "adaptation à l'ordre existant. Il signifie refus.\n\n" +
                    "**Au-delà de la résilience**\n\n" +
                    "La véritable résilience n'est pas seulement la capacité à se relever après une crise. " +
                    "C'est la capacité à empêcher que la crise devienne une condition permanente de l'existence. " +
                    "C'est la capacité à nommer les causes de la faim, à défendre les biens communs, " +
                    "à construire collectivement un avenir où l'alimentation cesse d'être une marchandise " +
                    "pour redevenir ce qu'elle n'aurait jamais dû cesser d'être : un droit fondamental.",
                    // résultats
                    "Document publié en 3 langues (arabe, français, anglais). " +
                    "Diffusé dans les réseaux de l'Alliance et auprès des organisations membres de la région MENA.",
                    "Groupe Jeunes ASA-MENA",
                    "Souveraineté alimentaire, Justice climatique, Systèmes alimentaires, Résilience",
                    "Publication",
                    "ar,fr,en",
                    null
                ));

                // ── Activités exemples ──────────────────────────────────────
                activiteRepo.save(new Activite(null,
                    "Atelier régional sur la souveraineté semencière",
                    LocalDate.of(2024, 3, 15), "Tunis, Tunisie",
                    "Face à la standardisation des variétés et à la dépendance aux semences commerciales.",
                    "Réunion de 45 agriculteurs et agricultrices de 8 pays MENA pour partager leurs pratiques de conservation et d'échange de semences paysannes.",
                    null,
                    "Charte régionale sur les droits semenciers adoptée. Réseau d'échange de semences créé.",
                    "Groupe Femmes, Groupe Syndicalistes", "Semences, Souveraineté alimentaire", "Formation", null, null));

                activiteRepo.save(new Activite(null,
                    "Forum international de la pêche artisanale MENA",
                    LocalDate.of(2024, 5, 20), "Casablanca, Maroc",
                    "Protection des ressources aquatiques et droits des communautés côtières.",
                    "Forum réunissant 120 pêcheurs artisanaux de 6 pays pour défendre leurs droits face à la pêche industrielle.",
                    null,
                    "Déclaration commune adoptée. Plaidoyer porté au niveau FAO.",
                    "Groupe Pêche", "Pêche artisanale, Souveraineté alimentaire", "Plaidoyer", null, null));

                activiteRepo.save(new Activite(null,
                    "Université d'été des jeunes agroécologistes",
                    LocalDate.of(2024, 7, 10), "Amman, Jordanie",
                    "Renforcement du leadership des jeunes dans les systèmes alimentaires.",
                    "Semaine de formation intensive pour 60 jeunes militants de 10 pays sur l'agroécologie et le plaidoyer.",
                    null,
                    "60 jeunes formés, 15 projets communautaires lancés dans leurs territoires.",
                    "Groupe Jeunes", "Agroécologie, Justice climatique", "Formation", null, null));

                activiteRepo.save(new Activite(null,
                    "Recherche participative sur les droits fonciers des femmes",
                    LocalDate.of(2024, 9, 5), "Le Caire, Égypte",
                    "Documenter les obstacles à l'accès à la terre pour les femmes rurales dans la région.",
                    "Étude menée dans 5 pays avec 200 femmes rurales sur leurs droits fonciers et leur accès aux ressources.",
                    null,
                    "Rapport publié, recommandations portées auprès des gouvernements.",
                    "Groupe Femmes, Groupe Recherche", "Terre, Justice sociale", "Recherche", null, null));

                activiteRepo.save(new Activite(null,
                    "Campagne régionale pour la gouvernance de l'eau",
                    LocalDate.of(2024, 11, 12), "Beyrouth, Liban",
                    "La région MENA est l'une des plus exposées au stress hydrique mondial.",
                    "Mobilisation citoyenne dans 7 pays sur la gouvernance équitable de l'eau comme bien commun.",
                    null,
                    "Pétition de 15 000 signatures remise aux gouvernements. Couverture médiatique internationale.",
                    "Groupe Data, Groupe Syndicalistes", "Eau, Justice climatique", "Mobilisation", null, null));
            }
        };
    }
}
