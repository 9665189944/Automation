package com.example.demo.Repository;


import com.example.demo.Model.AutomationMaster;
import com.example.demo.Model.AutomationMasterConfig;

import java.util.Optional;

public interface AutomationMasterRepositoryCustom {

    boolean isMsisdnAllowed(
            String keyword,
            String action,
            String msisdn,
            String empId
    );

    Optional<AutomationMasterConfig> findMasterConfig(
            String keyword,
            String action,
            String serverSynonyms
    );

    void insertLog(
            String keyword,
            String msisdn,
            String action,
            String application,
            String serverSynonyms,
            String serverIp,
            String shPath,
            String shName,
            String att1,
            String att2,
            String errorMsg
    );

}

