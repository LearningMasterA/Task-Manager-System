package com.example.taskmanager.model;

import lombok.*;

@Data @NoArgsConstructor @AllArgsConstructor @Builder
public class FileMeta {
    private String filename;
    private String originalName;
    private long size;
    private String contentType;
    private String downloadUrl;
}
