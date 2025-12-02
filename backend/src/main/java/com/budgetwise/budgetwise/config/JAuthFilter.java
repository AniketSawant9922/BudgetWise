package com.budgetwise.budgetwise.config;

import com.budgetwise.budgetwise.service.CustomUserDetailsService;
import com.budgetwise.budgetwise.service.JwtUtil;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.*;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class JAuthFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;
    private final CustomUserDetailsService userDetailsService;

    public JAuthFilter(JwtUtil jwtUtil, CustomUserDetailsService userDetailsService) {
        this.jwtUtil = jwtUtil;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException {

        String header = request.getHeader("Authorization");
        String token = null;
        String username = null;

        if (header != null && header.startsWith("Bearer ")) {
            token = header.substring(7);
            System.out.println("DEBUG: JWT Token found in header: " + token.substring(0, Math.min(20, token.length())) + "...");

            try {
                if (jwtUtil.validateToken(token)) {
                    username = jwtUtil.extractUsername(token);
                    System.out.println("DEBUG: JWT validated successfully. Username: " + username);
                } else {
                    System.err.println("JWT validation failed: Token invalid");
                }
            } catch (Exception e) {
                System.err.println("JWT validation error: " + e.getMessage());
                e.printStackTrace();
            }
        } else {
            System.out.println("DEBUG: No Authorization header found in request for " + request.getMethod() + " " + request.getRequestURI());
        }

        if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
            try {
                System.out.println("DEBUG: Loading user details for username: " + username);
                UserDetails userDetails = userDetailsService.loadUserByUsername(username);
                UsernamePasswordAuthenticationToken authToken =
                        new UsernamePasswordAuthenticationToken(
                                userDetails,
                                null,
                                userDetails.getAuthorities()
                        );

                SecurityContextHolder.getContext().setAuthentication(authToken);
                System.out.println("DEBUG: Authentication set successfully for user: " + username);
            } catch (Exception e) {
                System.err.println("Auth error: " + e.getMessage());
                e.printStackTrace();
            }
        } else if (username == null) {
            System.out.println("DEBUG: Username is null, authentication will not be set");
        }

        filterChain.doFilter(request, response);
    }
}
