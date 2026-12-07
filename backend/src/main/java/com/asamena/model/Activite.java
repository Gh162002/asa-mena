package com.asamena.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Activite {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String titre;
    private LocalDate date;
    private String lieu;

    @Column(length = 3000) private String contexte;
    @Column(columnDefinition = "TEXT") private String description;
    @Column(columnDefinition = "TEXT") private String contenuComplet;   // texte long du document
    @Column(length = 1000) private String resultats;

    private String groupesImpliques;
    private String thematiques;
    private String categorie;
    private String langue;   // "ar,fr,en" — langues disponibles dans le document

    @Column(length = 500) private String documentUrl;  // lien PDF si disponible
}
