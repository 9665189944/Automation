package com.example.demo.Repository;

import com.example.demo.Model.AutomationUser;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AutomationUserRepository extends JpaRepository<AutomationUser, Long> {
}
