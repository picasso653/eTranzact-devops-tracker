package com.etranzact.devops.resource;

import com.etranzact.devops.dto.StatsDto;
import com.etranzact.devops.model.DowntimeReport;
import io.quarkus.hibernate.reactive.panache.common.WithTransaction;
import io.quarkus.panache.common.Sort;
import io.smallrye.mutiny.Uni;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.List;

@Path("/api/v1/downtime-reports")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class DowntimeResource {

    @GET
    @io.quarkus.hibernate.reactive.panache.common.WithSession
    public Uni<List<DowntimeReport>> getAll(@QueryParam("severity") DowntimeReport.Severity severity) {
        if (severity != null) {
            return DowntimeReport.list("severity = ?1", Sort.descending("startTime"), severity);
        }
        return DowntimeReport.listAll(Sort.descending("startTime"));
    }

    @POST
    @WithTransaction
    public Uni<Response> create(DowntimeReport report) {
        if (report == null || report.applicationName == null || report.severity == null) {
            throw new WebApplicationException("Application name and severity are required", 400);
        }
        report.id = null; // Ensure it's treated as a new entity
        return report.persist()
                .replaceWith(Response.status(Response.Status.CREATED).entity(report).build());
    }

    @GET
    @Path("/stats")
    @io.quarkus.hibernate.reactive.panache.common.WithSession
    public Uni<StatsDto> getStats() {
        Uni<Long> totalCount = DowntimeReport.count();
        Uni<Long> highCount = DowntimeReport.count("severity", DowntimeReport.Severity.HIGH);

        // MTTR Calculation
        Uni<Double> avgDuration = DowntimeReport.listAll().map(list -> {
            List<DowntimeReport> reports = (List<DowntimeReport>) (Object) list;
            return reports.stream()
                    .filter(r -> r.durationMinutes != null)
                    .mapToInt(r -> r.durationMinutes)
                    .average()
                    .orElse(0.0);
        });

        return Uni.combine().all().unis(totalCount, highCount, avgDuration)
                .combinedWith((total, high, avg) -> new StatsDto(total, high, avg));
    }
}
