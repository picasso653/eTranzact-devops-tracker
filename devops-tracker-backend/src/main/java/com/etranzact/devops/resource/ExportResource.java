package com.etranzact.devops.resource;

import com.etranzact.devops.model.Deployment;
import com.etranzact.devops.model.DowntimeReport;
import com.lowagie.text.Document;
import com.lowagie.text.Paragraph;
import com.lowagie.text.pdf.PdfWriter;
import io.smallrye.mutiny.Uni;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVPrinter;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.PrintWriter;
import java.time.LocalDateTime;
import java.util.List;

@Path("/api/v1/export")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class ExportResource {

    @GET
    @Path("/deployments")
    @io.quarkus.hibernate.reactive.panache.common.WithSession
    public Uni<Response> exportDeployments(@QueryParam("format") String format) {
        return Deployment.<Deployment>listAll().map(list -> {
            if ("csv".equalsIgnoreCase(format)) {
                return generateDeploymentsCsv(list);
            } else {
                return generateDeploymentsPdf(list);
            }
        });
    }

    @GET
    @Path("/downtime")
    @io.quarkus.hibernate.reactive.panache.common.WithSession
    public Uni<Response> exportDowntime(@QueryParam("format") String format) {
        return DowntimeReport.<DowntimeReport>listAll().map(list -> {
            if ("csv".equalsIgnoreCase(format)) {
                return generateDowntimeCsv(list);
            } else {
                return generateDowntimePdf(list);
            }
        });
    }

    private Response generateDeploymentsCsv(List<Deployment> list) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        try (CSVPrinter printer = new CSVPrinter(new PrintWriter(out),
                CSVFormat.DEFAULT.withHeader("App Name", "Date", "Description", "Path"))) {
            for (Deployment d : list) {
                printer.printRecord(d.applicationName, d.deploymentDate, d.description, d.applicationPath);
            }
            printer.flush();
        } catch (IOException e) {
            return Response.serverError().build();
        }
        return Response.ok(out.toByteArray())
                .header("Content-Disposition", "attachment; filename=deployments.csv")
                .type("text/csv")
                .build();
    }

    private Response generateDeploymentsPdf(List<Deployment> list) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document document = new Document();
        PdfWriter.getInstance(document, out);
        document.open();
        document.add(new Paragraph("Deployment History Report"));
        document.add(new Paragraph("Generated at: " + LocalDateTime.now()));
        document.add(new Paragraph(" "));
        for (Deployment d : list) {
            document.add(
                    new Paragraph(String.format("[%s] %s - %s", d.deploymentDate, d.applicationName, d.description)));
        }
        document.close();
        return Response.ok(out.toByteArray())
                .header("Content-Disposition", "attachment; filename=deployments.pdf")
                .type("application/pdf")
                .build();
    }

    private Response generateDowntimeCsv(List<DowntimeReport> list) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        try (CSVPrinter printer = new CSVPrinter(new PrintWriter(out), CSVFormat.DEFAULT.withHeader("App Name",
                "Severity", "Start", "End", "Duration (min)", "Description"))) {
            for (DowntimeReport r : list) {
                printer.printRecord(r.applicationName, r.severity, r.startTime, r.endTime, r.durationMinutes,
                        r.description);
            }
            printer.flush();
        } catch (IOException e) {
            return Response.serverError().build();
        }
        return Response.ok(out.toByteArray())
                .header("Content-Disposition", "attachment; filename=downtime.csv")
                .type("text/csv")
                .build();
    }

    private Response generateDowntimePdf(List<DowntimeReport> list) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document document = new Document();
        PdfWriter.getInstance(document, out);
        document.open();
        document.add(new Paragraph("Downtime Incident Report"));
        document.add(new Paragraph("Generated at: " + LocalDateTime.now()));
        document.add(new Paragraph(" "));
        for (DowntimeReport r : list) {
            document.add(new Paragraph(String.format("[%s] %s (%s) - Duration: %d min", r.startTime, r.applicationName,
                    r.severity, r.durationMinutes)));
            document.add(new Paragraph("Details: " + r.description));
            document.add(new Paragraph("---"));
        }
        document.close();
        return Response.ok(out.toByteArray())
                .header("Content-Disposition", "attachment; filename=downtime.pdf")
                .type("application/pdf")
                .build();
    }
}
