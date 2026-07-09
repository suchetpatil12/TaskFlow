package com.suchet.taskflow.repository;

import com.suchet.taskflow.entity.Attachment;
import com.suchet.taskflow.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AttachmentRepository extends JpaRepository<Attachment, Long> {

    List<Attachment> findByTask(Task task);

}