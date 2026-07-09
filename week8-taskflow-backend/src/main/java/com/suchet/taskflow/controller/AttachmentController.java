package com.suchet.taskflow.controller;

import com.suchet.taskflow.dto.ApiResponse;
import com.suchet.taskflow.dto.AttachmentResponse;
import com.suchet.taskflow.service.AttachmentService;
import com.suchet.taskflow.util.ResponseBuilder;
import lombok.RequiredArgsConstructor;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.util.List;

@RestController
@RequestMapping("/api/attachments")
@RequiredArgsConstructor
public class AttachmentController {

    private final AttachmentService attachmentService;

    @PostMapping(
            value = "/task/{taskId}",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ApiResponse<AttachmentResponse> uploadFile(

            @PathVariable Long taskId,

            @RequestParam("file") MultipartFile file

    ) {

        return ResponseBuilder.success(
                "File Uploaded Successfully",
                attachmentService.uploadFile(taskId, file)
        );
    }

    @GetMapping("/task/{taskId}")
    public ApiResponse<List<AttachmentResponse>> getAttachments(
            @PathVariable Long taskId) {

        return ResponseBuilder.success(
                "Attachments Retrieved Successfully",
                attachmentService.getAttachments(taskId)
        );
    }

    @GetMapping("/{attachmentId}")
    public ResponseEntity<Resource> downloadAttachment(
            @PathVariable Long attachmentId) {

        Resource resource = attachmentService.downloadAttachment(attachmentId);

        String contentType = "application/octet-stream";

        try {
            contentType = Files.probeContentType(resource.getFile().toPath());

            if (contentType == null) {
                contentType = "application/octet-stream";
            }

        } catch (IOException ignored) {
        }

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + resource.getFilename() + "\""
                )
                .body(resource);
    }

    @DeleteMapping("/{attachmentId}")
    public ApiResponse<String> deleteAttachment(
            @PathVariable Long attachmentId) {

        attachmentService.deleteAttachment(attachmentId);

        return ResponseBuilder.success(
                "Attachment Deleted Successfully",
                "Deleted"
        );
    }
}