package com.etranzact.devops.service;

import com.etranzact.devops.model.Deployment;
import com.etranzact.devops.model.DowntimeReport;
import io.quarkus.hibernate.reactive.panache.Panache;
import io.quarkus.runtime.StartupEvent;
import io.smallrye.mutiny.Uni;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.enterprise.event.Observes;
import jakarta.inject.Inject;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@ApplicationScoped
public class DataInitializer {

        @Inject
        io.vertx.mutiny.core.Vertx vertx;

        void init(@Observes StartupEvent ev) {
                System.out.println("DataInitializer.init() called");
                vertx.runOnContext(() -> {
                        System.out.println("DataInitializer running on Vert.x context");
                        Panache.withTransaction(() -> Deployment.count()
                                        .chain(count -> {
                                                System.out.println("Current deployment count: " + count);
                                                if (count == 0) {
                                                        System.out.println("Seeding dummy data...");
                                                        return createDummyData();
                                                }
                                                return Uni.createFrom().voidItem();
                                        })).subscribe().with(
                                                        item -> System.out
                                                                        .println("Dummy data seeding process finished"),
                                                        failure -> {
                                                                System.err.println("Failed to seed dummy data: "
                                                                                + failure.getMessage());
                                                                failure.printStackTrace();
                                                        });
                });
        }

        private Uni<Void> createDummyData() {
                List<Deployment> deployments = new ArrayList<>();

                // Add dummy deployments
                deployments.add(createDeployment("Payment Gateway",
                                "Performance optimizations and bug fixes in transaction processing",
                                "/opt/apps/payment-v2", 1));
                deployments
                                .add(createDeployment("Auth Service", "Security patch for OAuth2 flow",
                                                "/opt/apps/auth-service", 2));
                deployments.add(createDeployment("Email API", "Notification template updates", "/var/www/email-api",
                                3));
                deployments.add(createDeployment("Merchant Dashboard", "UI improvements and new analytics module",
                                "/opt/etrancact/dashboard", 4));
                deployments.add(
                                createDeployment("Audit Log Service", "Scaling up database connection pool",
                                                "/opt/audit-service", 5));
                deployments.add(createDeployment("Payment Gateway", "Support for new mobile money provider",
                                "/opt/apps/payment-v2", 6));

                List<DowntimeReport> reports = new ArrayList<>();
                // Add dummy incidents
                reports.add(createReport("Auth Service", "Login, Token Refresh", DowntimeReport.Severity.HIGH,
                                "Database connection pool exhausted due to spike in traffic", 2, 45));
                reports.add(createReport("Payment Gateway", "Momo Collections", DowntimeReport.Severity.MEDIUM,
                                "Latency issues with telco provider API", 5, 120));
                reports.add(createReport("Notification Engine", "SMS Delivery", DowntimeReport.Severity.LOW,
                                "Upstream provider maintenance", 7, 30));
                reports.add(createReport("Reporting Dashboard", "Daily Exports", DowntimeReport.Severity.MEDIUM,
                                "Disk space full on reporting server", 10, 60));

                Uni<Void> deploymentUni = Uni.combine().all().unis(
                                deployments.stream().map(d -> d.persist()).toList()).discardItems();

                Uni<Void> reportUni = Uni.combine().all().unis(
                                reports.stream().map(r -> r.persist()).toList()).discardItems();

                return Uni.combine().all().unis(deploymentUni, reportUni).discardItems();
        }

        private Deployment createDeployment(String name, String desc, String path, int daysAgo) {
                Deployment d = new Deployment();
                d.applicationName = name;
                d.description = desc;
                d.applicationPath = path;
                d.deploymentDate = LocalDateTime.now().minusDays(daysAgo);
                return d;
        }

        private DowntimeReport createReport(String name, String services, DowntimeReport.Severity severity, String desc,
                        int daysAgo, int duration) {
                DowntimeReport r = new DowntimeReport();
                r.applicationName = name;
                r.servicesAffected = services;
                r.severity = severity;
                r.description = desc;
                r.startTime = LocalDateTime.now().minusDays(daysAgo).minusMinutes(duration);
                r.endTime = LocalDateTime.now().minusDays(daysAgo);
                r.durationMinutes = duration;
                return r;
        }
}
