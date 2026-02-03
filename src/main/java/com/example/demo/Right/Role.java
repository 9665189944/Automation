package com.example.demo.Right;

import com.example.demo.Right.Role;

import java.util.List;

public enum Role {

    ADMIN(List.of(Right.VIEW_TAB1, Right.VIEW_USER, Right.VIEW_TAB2, Right.EDIT_USER, Right.DELETE_USER)),
    MANAGER(List.of(Right.VIEW_TAB1, Right.VIEW_TAB2)),
    USER(List.of(Right.VIEW_TAB1)),
    VIEWER(List.of(Right.VIEW_TAB1));

    private final List<Right> rights;

    Role(List<Right> rights) {
        this.rights = rights;
    }

    public List<Right> getRights() {
        return rights;
    }

    public static Role fromUserType(String userType) {
        return switch (userType) {
            case "1" -> ADMIN;
            case "2" -> MANAGER;
            case "3" -> USER;

            default -> VIEWER; // fallback
        };
    }
}
