package com.etranzact.devops.dto;

public class StatsDto {
    public long totalIncidents;
    public long highSeverityCount;
    public double averageResolutionTimeMinutes;

    public StatsDto() {
    }

    public StatsDto(long totalIncidents, long highSeverityCount, double averageResolutionTimeMinutes) {
        this.totalIncidents = totalIncidents;
        this.highSeverityCount = highSeverityCount;
        this.averageResolutionTimeMinutes = averageResolutionTimeMinutes;
    }
}
