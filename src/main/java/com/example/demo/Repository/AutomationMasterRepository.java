package com.example.demo.Repository;


import com.example.demo.Model.AutomationMaster;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;

public interface AutomationMasterRepository extends JpaRepository<AutomationMaster, Long> {
    Optional<AutomationMaster> findByKeyword(String keyword);

    @Query("SELECT a FROM AutomationMaster a WHERE a.keyword = :keyword AND a.action = :action AND a.application = :application AND a.serverSynonyms = :serverSynonyms AND a.serverIp = :serverIp AND a.shPath = :shPath AND a.shName = :shName AND a.att1 = :att1")
    Optional<AutomationMaster> findExactDuplicate(
            String keyword, String action, String application,
            String serverSynonyms, String serverIp,
            String shPath, String shName,
            String att1, String att2
    );


}

