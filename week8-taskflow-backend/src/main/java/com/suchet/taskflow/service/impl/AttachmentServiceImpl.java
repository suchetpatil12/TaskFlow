package com.suchet.taskflow.service.impl;

import com.suchet.taskflow.dto.AttachmentResponse;
import com.suchet.taskflow.entity.Attachment;
import com.suchet.taskflow.entity.Task;
import com.suchet.taskflow.repository.AttachmentRepository;
import com.suchet.taskflow.repository.TaskRepository;
import com.suchet.taskflow.service.AttachmentService;
import com.suchet.taskflow.service.ValidationService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AttachmentServiceImpl implements AttachmentService {

    private final AttachmentRepository attachmentRepository;
    private final ValidationService validationService;

    @Value("${file.upload-dir}")
    private String uploadDir;

    @Override
    public AttachmentResponse uploadFile(Long taskId, MultipartFile file) {

        try {

            Task task = validationService.getTask(taskId);

            String originalFileName = file.getOriginalFilename();

            String uniqueFileName =
                    UUID.randomUUID() + "_" + originalFileName;

            Path uploadPath = Paths.get(uploadDir);

            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            Path target = uploadPath.resolve(uniqueFileName);

            Files.copy(
                    file.getInputStream(),
                    target,
                    StandardCopyOption.REPLACE_EXISTING
            );

            Attachment attachment = Attachment.builder()
                    .fileName(originalFileName)
                    .storedFileName(uniqueFileName)
                    .fileType(file.getContentType())
                    .fileSize(file.getSize())
                    .task(task)
                    .build();

            Attachment savedAttachment =
                    attachmentRepository.save(attachment);

            return AttachmentResponse.builder()
                    .id(savedAttachment.getId())
                    .fileName(savedAttachment.getFileName())
                    .fileType(savedAttachment.getFileType())
                    .fileSize(savedAttachment.getFileSize())
                    .downloadUrl("/api/attachments/" + savedAttachment.getId())
                    .build();

        } catch (IOException e) {

            throw new RuntimeException("File upload failed");
        }
    }

    @Override
    public List<AttachmentResponse> getAttachments(Long taskId) {

        Task task = validationService.getTask(taskId);

        return attachmentRepository.findByTask(task)
                .stream()
                .map(attachment -> AttachmentResponse.builder()
                        .id(attachment.getId())
                        .fileName(attachment.getFileName())
                        .fileType(attachment.getFileType())
                        .fileSize(attachment.getFileSize())
                        .downloadUrl("/api/attachments/" + attachment.getId())
                        .build())
                .toList();
    }

    @Override
    public void deleteAttachment(Long attachmentId) {

        Attachment attachment = attachmentRepository.findById(attachmentId)
                .orElseThrow(() ->
                        new RuntimeException("Attachment not found"));

        try {
            Files.deleteIfExists(Paths.get(attachment.getStoredFileName()));
        } catch (IOException e) {
            throw new RuntimeException("Unable to delete file");
        }

        attachmentRepository.delete(attachment);
    }

    @Override
    public Resource downloadAttachment(Long attachmentId) {

        Attachment attachment = attachmentRepository.findById(attachmentId)
                .orElseThrow(() ->
                        new RuntimeException("Attachment not found"));

        try {

            Path path = Paths.get(attachment.getStoredFileName());

            Resource resource = new UrlResource(path.toUri());

            if (resource.exists()) {
                return resource;
            }

            throw new RuntimeException("File not found");

        } catch (MalformedURLException e) {

            throw new RuntimeException("Invalid file path");
        }
    }
}