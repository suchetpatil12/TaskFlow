package com.suchet.taskflow.util;

import com.suchet.taskflow.entity.User;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;

public class SecurityUtil {

    private SecurityUtil() {
    }

    public static User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        System.out.println("AUTH OBJECT = " + authentication);

        if (authentication == null) {
            return null;
        }

        Object principal =
                authentication.getPrincipal();

        System.out.println("PRINCIPAL CLASS = "
                + principal.getClass().getName());

        if (principal instanceof User user) {
            return user;
        }

        return null;
    }
}