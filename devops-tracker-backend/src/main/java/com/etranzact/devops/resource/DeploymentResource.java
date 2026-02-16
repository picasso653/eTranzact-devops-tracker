package com.etranzact.devops.resource;

import com.etranzact.devops.model.Deployment;
import io.quarkus.hibernate.reactive.panache.common.WithTransaction;
import io.quarkus.panache.common.Sort;
import io.smallrye.mutiny.Uni;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.util.List;
import java.util.UUID;

@Path("/api/v1/deployments")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class DeploymentResource {

    @GET
    @io.quarkus.hibernate.reactive.panache.common.WithSession
    public Uni<List<Deployment>> getAll(@QueryParam("app_name") String appName) {
        if (appName != null && !appName.isEmpty()) {
            return Deployment.list("applicationName = ?1", Sort.descending("deploymentDate"), appName);
        }
        return Deployment.listAll(Sort.descending("deploymentDate"));
    }

    @POST
    @WithTransaction
    public Uni<Response> create(Deployment deployment) {
        if (deployment == null || deployment.applicationName == null) {
            throw new WebApplicationException("Application name is required", 400);
        }
        deployment.id = null; // Ensure it's treated as a new entity
        return deployment.persist()
                .replaceWith(Response.status(Response.Status.CREATED).entity(deployment).build());
    }

    @GET
    @Path("/{id}")
    @io.quarkus.hibernate.reactive.panache.common.WithSession
    public Uni<Deployment> getById(UUID id) {
        return Deployment.findById(id);
    }
}
