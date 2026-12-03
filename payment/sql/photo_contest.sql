-- HPRC Amateur Polo Photography Contest (one table for every edition, keyed by
-- `contest` slug from payment/photo_contest.php, e.g. 'polo-photo-2026-12').
-- Run once on the production MySQL server before go-live.

CREATE TABLE IF NOT EXISTS `photo_contest_entries` (
  `id`             INT(11) NOT NULL AUTO_INCREMENT,
  `contest`        VARCHAR(64)  NOT NULL,
  `name`           VARCHAR(255) DEFAULT NULL,
  `age`            SMALLINT     DEFAULT NULL,
  `mobile`         VARCHAR(32)  DEFAULT NULL,
  `email`          VARCHAR(255) DEFAULT NULL,
  `city`           VARCHAR(128) DEFAULT NULL,
  `occupation`     VARCHAR(128) DEFAULT NULL,
  `camera`         VARCHAR(255) DEFAULT NULL,
  `creditName`     VARCHAR(255) DEFAULT NULL,
  `isMember`       TINYINT(1)   NOT NULL DEFAULT 0,
  `membershipNo`   VARCHAR(64)  DEFAULT NULL,
  `instagram`      VARCHAR(128) DEFAULT NULL,
  `guardian`       VARCHAR(255) DEFAULT NULL,
  `days`           VARCHAR(255) DEFAULT NULL,
  -- 'online' (CCAvenue) or 'reception' (cash/card at the club; marked paid in admin)
  `payMethod`      VARCHAR(16)  NOT NULL DEFAULT 'online',
  `amount`         VARCHAR(32)  DEFAULT NULL,
  `currency`       VARCHAR(8)   DEFAULT 'INR',
  -- NULL = online payment not completed; 'Awaiting reception payment'; 'Success'; or CCAvenue failure status
  `order_status`   VARCHAR(64)  DEFAULT NULL,
  `tracking_id`    VARCHAR(128) DEFAULT NULL,
  `bank_ref_no`    VARCHAR(128) DEFAULT NULL,
  `payment_mode`   VARCHAR(64)  DEFAULT NULL,
  `status_message` VARCHAR(255) DEFAULT NULL,
  `trans_date`     VARCHAR(64)  DEFAULT NULL,
  `created_at`     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_contest_status` (`contest`, `order_status`),
  KEY `idx_mobile` (`mobile`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Submitted photographs (max 10 per entry, enforced in photoContestUpload.php).
-- Files live in payment/uploads/photo_contest/photos/.
CREATE TABLE IF NOT EXISTS `photo_contest_photos` (
  `id`           INT(11) NOT NULL AUTO_INCREMENT,
  `entry_id`     INT(11) NOT NULL,
  `filePath`     VARCHAR(512) NOT NULL,
  `originalName` VARCHAR(255) DEFAULT NULL,
  `sizeBytes`    INT(11)      DEFAULT NULL,
  `created_at`   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_entry` (`entry_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
