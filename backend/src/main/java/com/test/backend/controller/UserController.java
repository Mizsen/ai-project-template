package com.test.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
public class UserController {

    @GetMapping("/users")
    public List<Map<String, Object>> getUserList() {
        List<Map<String, Object>> users = new ArrayList<>();
        
        Map<String, Object> user1 = Map.of(
            "id", 1,
            "name", "张三",
            "email", "zhangsan@example.com",
            "age", 25
        );
        
        Map<String, Object> user2 = Map.of(
            "id", 2,
            "name", "李四",
            "email", "lisi@example.com",
            "age", 30
        );
        
        Map<String, Object> user3 = Map.of(
            "id", 3,
            "name", "王五",
            "email", "wangwu@example.com",
            "age", 28
        );
        
        users.add(user1);
        users.add(user2);
        users.add(user3);
        
        return users;
    }

    @GetMapping("/hello")
    public Map<String, String> hello() {
        return Map.of("message", "Hello from Spring Boot!");
    }
}