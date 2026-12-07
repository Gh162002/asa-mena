package com.asamena.controller;

import com.asamena.model.Activite;
import com.asamena.repository.ActiviteRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/activites")
public class ActiviteController {

    private final ActiviteRepository repo;

    public ActiviteController(ActiviteRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Activite> getAll(@RequestParam(required = false) String categorie) {
        if (categorie != null && !categorie.isBlank()) {
            return repo.findByCategorieIgnoreCaseOrderByDateDesc(categorie);
        }
        return repo.findAllByOrderByDateDesc();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Activite> getById(@PathVariable Long id) {
        return repo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Activite create(@RequestBody Activite activite) {
        return repo.save(activite);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Activite> update(@PathVariable Long id, @RequestBody Activite data) {
        return repo.findById(id).map(a -> {
            a.setTitre(data.getTitre());
            a.setDate(data.getDate());
            a.setLieu(data.getLieu());
            a.setContexte(data.getContexte());
            a.setDescription(data.getDescription());
            a.setContenuComplet(data.getContenuComplet());
            a.setResultats(data.getResultats());
            a.setGroupesImpliques(data.getGroupesImpliques());
            a.setThematiques(data.getThematiques());
            a.setCategorie(data.getCategorie());
            a.setLangue(data.getLangue());
            a.setDocumentUrl(data.getDocumentUrl());
            return ResponseEntity.ok(repo.save(a));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) return ResponseEntity.notFound().build();
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
