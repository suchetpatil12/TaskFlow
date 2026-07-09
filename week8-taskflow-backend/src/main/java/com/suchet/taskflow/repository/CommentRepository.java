package com.suchet.taskflow.repository;

import com.suchet.taskflow.entity.Comment;
import com.suchet.taskflow.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentRepository extends JpaRepository<Comment, Long> {

    List<Comment> findByTask(Task task);

}