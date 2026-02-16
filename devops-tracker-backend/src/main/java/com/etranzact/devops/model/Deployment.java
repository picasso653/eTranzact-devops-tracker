package com.etranzact.devops.model;

import io.quarkus.hibernate.reactive.panache.PanacheEntityBase;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "deployments")
public class Deployment extends PanacheEntityBase {

    @Id
    @GeneratedValue
    public UUID id;

    @Column(name = "application_name", nullable = false)
    public String applicationName;

    @Column(name = "deployment_date", nullable = false)
    public LocalDateTime deploymentDate;

    @Column(columnDefinition = "TEXT")
    public String description;

    @Column(name = "application_path", nullable = false, columnDefinition = "TEXT")
    public String applicationPath;

    @Column(name = "created_at")
    public LocalDateTime createdAt;

    @PrePersist
    void prePersist() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (deploymentDate == null) {
            deploymentDate = LocalDateTime.now();
        }
    }
}
