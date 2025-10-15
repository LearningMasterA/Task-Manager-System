package com.example.taskmanager.controller;

import com.example.taskmanager.model.Task;
import com.example.taskmanager.repository.TaskRepository;
import com.example.taskmanager.model.FileMeta;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Page;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;

import java.nio.file.*;
import java.time.LocalDate;
import java.util.*;
import java.io.IOException;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {
    private final TaskRepository repo;
    @Value("${file.upload-dir:uploads}")
    private String uploadDir;

    public TaskController(TaskRepository repo) { this.repo = repo; }

    @PostMapping
    public Task createTask(@RequestPart("task") Task task, @RequestPart(value="files", required=false) MultipartFile[] files) throws IOException {
        if (files != null && files.length > 3) throw new RuntimeException("Max 3 files allowed");
        List<FileMeta> metas = new ArrayList<>();
        if (files != null) {
            Files.createDirectories(Paths.get(uploadDir));
            for (MultipartFile f : files) {
                if (!"application/pdf".equals(f.getContentType())) continue;
                String filename = UUID.randomUUID().toString() + ".pdf";
                Path dest = Paths.get(uploadDir).resolve(filename);
                Files.copy(f.getInputStream(), dest, StandardCopyOption.REPLACE_EXISTING);
                FileMeta m = FileMeta.builder()
                        .filename(filename)
                        .originalName(f.getOriginalFilename())
                        .size(f.getSize())
                        .contentType(f.getContentType())
                        .downloadUrl("/api/tasks/files/" + filename)
                        .build();
                metas.add(m);
            }
        }
        task.setAttachments(metas);
        if (task.getDueDate()==null) task.setDueDate(LocalDate.now().plusDays(7));
        return repo.save(task);
    }

    @GetMapping
    public Page<Task> list(@RequestParam(defaultValue="0") int page, @RequestParam(defaultValue="10") int size) {
        Pageable p = PageRequest.of(page,size);
        return repo.findAll(p);
    }

    @GetMapping("/{id}")
    public Task get(@PathVariable String id) {
        return repo.findById(id).orElseThrow();
    }

    @PutMapping("/{id}")
    public Task update(@PathVariable String id, @RequestBody Task t) {
        Task ex = repo.findById(id).orElseThrow();
        ex.setTitle(t.getTitle()); ex.setDescription(t.getDescription());
        ex.setStatus(t.getStatus()); ex.setPriority(t.getPriority());
        ex.setDueDate(t.getDueDate()); ex.setAssignedTo(t.getAssignedTo());
        return repo.save(ex);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable String id) {
        repo.deleteById(id);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/files/{filename}")
    public ResponseEntity<?> download(@PathVariable String filename) throws IOException {
        Path p = Paths.get(uploadDir).resolve(filename);
        if (!Files.exists(p)) return ResponseEntity.notFound().build();
        byte[] data = Files.readAllBytes(p);
        return ResponseEntity.ok().header("Content-Disposition","attachment; filename="" + filename + """).body(data);
    }
}
