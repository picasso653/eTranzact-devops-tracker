package com.etranzact.devops.resource;

import com.etranzact.devops.model.Deployment;
import com.etranzact.devops.model.DowntimeReport;
import io.quarkus.hibernate.reactive.panache.Panache;
import io.smallrye.mutiny.Uni;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Path("/api/v1/seed")
@Produces(MediaType.APPLICATION_JSON)
public class SeedResource {

    @GET
    public Uni<String> seed() {
        return Panache.withTransaction(() -> Deployment.count()
                .chain(count -> {
                    if (count == 0) {
                        return createDummyData().replaceWith("Seeded dummy data");
                    }
                    return Uni.createFrom().item("Data already exists");
                }));
    }

    private Uni<Void> createDummyData() {
        List<Deployment> deployments = new ArrayList<>();
        deployments.add(createDeployment("Payment Gateway", "Performance optimizations", "/opt/apps/payment-v2", 1));
        deployments.add(createDeployment("Auth Service", "Security patch", "/opt/apps/auth-service", 2));
        deployments.add(createDeployment("Email API", "Template updates", "/var/www/email-api", 3));
        deployments.add(createDeployment("Merchant Dashboard", "UI improvements", "/opt/etrancact/dashboard", 4));

        List<DowntimeReport> reports = new ArrayList<>();
        reports.add(createReport("Auth Service", "Login", DowntimeReport.Severity.HIGH, "DB pool exhausted", 2, 45));
        reports.add(createReport("Payment Gateway", "Momo", DowntimeReport.Severity.MEDIUM, "Latency", 5, 120));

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
