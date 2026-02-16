package com.etranzact.devops.model;

import io.quarkus.hibernate.reactive.panache.PanacheEntityBase;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "downtime_reports")
public class DowntimeReport extends PanacheEntityBase {

    @Id
    @GeneratedValue
    public UUID id;

    @Column(name = "application_name", nullable = false)
    public String applicationName;

    @Column(name = "services_affected", nullable = false, columnDefinition = "TEXT")
    public String servicesAffected;

    @Column(name = "start_time", nullable = false)
    public LocalDateTime startTime;

    @Column(name = "end_time")
    public LocalDateTime endTime;

    @Column(name = "duration_minutes")
    public Integer durationMinutes;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    public Severity severity;

    @Column(columnDefinition = "TEXT")
    public String description;

    @Column(name = "created_at")
    public LocalDateTime createdAt;

    @PrePersist
    @PreUpdate
    void sync() {
        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
        if (startTime != null && endTime != null) {
            this.durationMinutes = (int) java.time.Duration.between(startTime, endTime).toMinutes();
        }
    }

    public enum Severity {
        HIGH, MEDIUM, LOW
    }
}
