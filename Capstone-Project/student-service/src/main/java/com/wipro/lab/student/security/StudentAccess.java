package com.wipro.lab.student.security;

import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.stereotype.Component;

// a student may only see their own records; staff may see all
@Component("access")
public class StudentAccess {

    public boolean canView(Long studentId, JwtAuthenticationToken authentication) {
        boolean staff = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN") || a.getAuthority().equals("ROLE_FACULTY"));
        Number own = authentication.getToken().getClaim("studentId");
        return staff || (own != null && own.longValue() == studentId);
    }
}
