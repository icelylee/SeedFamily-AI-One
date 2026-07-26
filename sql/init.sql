-- ============================================================
-- SeedFamily-AI-One 种子家庭智慧管家 - MySQL 8.0 完整建表脚本
-- 用途：本地 macOS 初始化数据库、表结构与基础索引
-- 执行：mysql -u root -p < sql/init.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS `seed_family`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `seed_family`;

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ------------------------------------------------------------
-- 用户表：系统登录账号
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_user`;
CREATE TABLE `sf_user` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `username` VARCHAR(64) NOT NULL COMMENT '登录用户名',
  `password_hash` VARCHAR(255) NOT NULL COMMENT '密码哈希（bcrypt）',
  `nickname` VARCHAR(64) NOT NULL DEFAULT '' COMMENT '昵称',
  `avatar` VARCHAR(512) NULL DEFAULT NULL COMMENT '头像URL',
  `phone` VARCHAR(32) NULL DEFAULT NULL COMMENT '手机号',
  `email` VARCHAR(128) NULL DEFAULT NULL COMMENT '邮箱',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '状态：1启用 0禁用',
  `last_login_at` DATETIME NULL DEFAULT NULL COMMENT '最后登录时间',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_username` (`username`),
  KEY `idx_phone` (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统用户表';

-- ------------------------------------------------------------
-- 家庭表：家庭数据隔离的根实体
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_family`;
CREATE TABLE `sf_family` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `name` VARCHAR(128) NOT NULL COMMENT '家庭名称',
  `code` VARCHAR(32) NOT NULL COMMENT '家庭邀请码',
  `owner_user_id` BIGINT UNSIGNED NOT NULL COMMENT '创建人/管理员用户ID',
  `description` VARCHAR(512) NULL DEFAULT NULL COMMENT '家庭简介',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '状态：1正常 0解散',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_code` (`code`),
  KEY `idx_owner` (`owner_user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='家庭表';

-- ------------------------------------------------------------
-- 家庭成员表：用户与家庭关联 + RBAC 角色
-- role: admin=家庭创建人/管理员 member=普通家庭成员
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_family_member`;
CREATE TABLE `sf_family_member` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID（数据隔离键）',
  `user_id` BIGINT UNSIGNED NOT NULL COMMENT '关联系统用户ID，可为空（仅档案成员）',
  `display_name` VARCHAR(64) NOT NULL COMMENT '成员显示名',
  `role` VARCHAR(32) NOT NULL DEFAULT 'member' COMMENT '角色：admin/member',
  `age_group` VARCHAR(32) NOT NULL DEFAULT 'adult' COMMENT '年龄段：child/adult/elder',
  `gender` VARCHAR(16) NULL DEFAULT NULL COMMENT '性别：male/female/other',
  `birthday` DATE NULL DEFAULT NULL COMMENT '生日',
  `relation` VARCHAR(64) NULL DEFAULT NULL COMMENT '与创建人关系：本人/配偶/子女/父母等',
  `avatar` VARCHAR(512) NULL DEFAULT NULL COMMENT '头像',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '状态：1在籍 0退出',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_family_user` (`family_id`, `user_id`),
  KEY `idx_family` (`family_id`),
  KEY `idx_user` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='家庭成员表';

-- ------------------------------------------------------------
-- 金刚智慧 - 六时书记录
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_six_time_record`;
CREATE TABLE `sf_six_time_record` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `member_id` BIGINT UNSIGNED NOT NULL COMMENT '成员ID',
  `record_date` DATE NOT NULL COMMENT '记录日期',
  `time_slot` VARCHAR(32) NOT NULL COMMENT '时段：dawn/morning/noon/afternoon/evening/night',
  `content` TEXT NOT NULL COMMENT '六时书内容',
  `mood` VARCHAR(32) NULL DEFAULT NULL COMMENT '情绪标签',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family_date` (`family_id`, `record_date`),
  KEY `idx_member` (`member_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='六时书记录';

-- ------------------------------------------------------------
-- 金刚智慧 - 四力量清理
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_four_power_record`;
CREATE TABLE `sf_four_power_record` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `member_id` BIGINT UNSIGNED NOT NULL COMMENT '成员ID',
  `record_date` DATE NOT NULL COMMENT '记录日期',
  `regret_power` TEXT NULL COMMENT '悔力内容',
  `rely_power` TEXT NULL COMMENT '依止力内容',
  `remedy_power` TEXT NULL COMMENT '对治力内容',
  `resolve_power` TEXT NULL COMMENT '誓愿力内容',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family_date` (`family_id`, `record_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='四力量清理记录';

-- ------------------------------------------------------------
-- 金刚智慧 - 种子四步骤规划
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_seed_step_plan`;
CREATE TABLE `sf_seed_step_plan` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `member_id` BIGINT UNSIGNED NOT NULL COMMENT '成员ID',
  `title` VARCHAR(128) NOT NULL COMMENT '规划标题',
  `step1_intent` TEXT NULL COMMENT '步骤1：发心/意图',
  `step2_method` TEXT NULL COMMENT '步骤2：方法',
  `step3_action` TEXT NULL COMMENT '步骤3：行动',
  `step4_review` TEXT NULL COMMENT '步骤4：复盘',
  `status` VARCHAR(32) NOT NULL DEFAULT 'draft' COMMENT '状态：draft/doing/done',
  `target_date` DATE NULL DEFAULT NULL COMMENT '目标完成日',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family` (`family_id`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='种子四步骤规划';

-- ------------------------------------------------------------
-- 金刚智慧 - 能断金刚知识库
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_vajra_knowledge`;
CREATE TABLE `sf_vajra_knowledge` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID（0表示系统公共知识）',
  `title` VARCHAR(256) NOT NULL COMMENT '标题',
  `category` VARCHAR(64) NOT NULL DEFAULT 'general' COMMENT '分类',
  `content` MEDIUMTEXT NOT NULL COMMENT '知识正文',
  `tags` VARCHAR(256) NULL DEFAULT NULL COMMENT '标签，逗号分隔',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family_category` (`family_id`, `category`),
  FULLTEXT KEY `ft_title_content` (`title`, `content`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='能断金刚知识库';

-- ------------------------------------------------------------
-- 金刚智慧 - 商业种子台账
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_business_seed`;
CREATE TABLE `sf_business_seed` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `member_id` BIGINT UNSIGNED NOT NULL COMMENT '成员ID',
  `seed_name` VARCHAR(128) NOT NULL COMMENT '种子名称/项目名',
  `seed_type` VARCHAR(64) NOT NULL DEFAULT 'business' COMMENT '类型：business/skill/relationship',
  `amount` DECIMAL(14,2) NULL DEFAULT NULL COMMENT '投入金额',
  `expected_result` TEXT NULL COMMENT '预期结果',
  `actual_result` TEXT NULL COMMENT '实际结果',
  `status` VARCHAR(32) NOT NULL DEFAULT 'sowing' COMMENT '状态：sowing/growing/harvested',
  `sow_date` DATE NULL DEFAULT NULL COMMENT '播种日期',
  `harvest_date` DATE NULL DEFAULT NULL COMMENT '收获日期',
  `remark` VARCHAR(512) NULL DEFAULT NULL COMMENT '备注',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family` (`family_id`),
  KEY `idx_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='商业种子台账';

-- ------------------------------------------------------------
-- 妮古玛瑜伽 + 冥想打卡
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_yoga_checkin`;
CREATE TABLE `sf_yoga_checkin` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `member_id` BIGINT UNSIGNED NOT NULL COMMENT '成员ID',
  `checkin_date` DATE NOT NULL COMMENT '打卡日期',
  `practice_type` VARCHAR(32) NOT NULL COMMENT '类型：niguma_yoga/meditation',
  `duration_minutes` INT NOT NULL DEFAULT 0 COMMENT '时长（分钟）',
  `feeling` VARCHAR(256) NULL DEFAULT NULL COMMENT '感受',
  `review_log` TEXT NULL COMMENT '复盘日志',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family_date` (`family_id`, `checkin_date`),
  KEY `idx_member_type` (`member_id`, `practice_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='瑜伽冥想打卡';

-- ------------------------------------------------------------
-- 健康管理 - 膳食记录（排除罕见病，面向全年龄段日常健康）
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_diet_record`;
CREATE TABLE `sf_diet_record` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `member_id` BIGINT UNSIGNED NOT NULL COMMENT '成员ID',
  `record_date` DATE NOT NULL COMMENT '记录日期',
  `meal_type` VARCHAR(32) NOT NULL COMMENT '餐次：breakfast/lunch/dinner/snack',
  `food_items` TEXT NOT NULL COMMENT '食物内容',
  `calories` INT NULL DEFAULT NULL COMMENT '估算卡路里',
  `water_ml` INT NULL DEFAULT 0 COMMENT '饮水量ml',
  `note` VARCHAR(512) NULL DEFAULT NULL COMMENT '备注',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family_date` (`family_id`, `record_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='膳食记录';

-- ------------------------------------------------------------
-- 健康管理 - 睡眠追踪
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_sleep_record`;
CREATE TABLE `sf_sleep_record` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `member_id` BIGINT UNSIGNED NOT NULL COMMENT '成员ID',
  `sleep_date` DATE NOT NULL COMMENT '睡眠归属日期',
  `bedtime` DATETIME NOT NULL COMMENT '入睡时间',
  `wake_time` DATETIME NOT NULL COMMENT '起床时间',
  `duration_minutes` INT NOT NULL DEFAULT 0 COMMENT '睡眠分钟数',
  `quality` TINYINT NOT NULL DEFAULT 3 COMMENT '质量1-5分',
  `note` VARCHAR(512) NULL DEFAULT NULL COMMENT '备注',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family_date` (`family_id`, `sleep_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='睡眠追踪';

-- ------------------------------------------------------------
-- 健康管理 - 运动打卡
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_exercise_record`;
CREATE TABLE `sf_exercise_record` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `member_id` BIGINT UNSIGNED NOT NULL COMMENT '成员ID',
  `record_date` DATE NOT NULL COMMENT '记录日期',
  `exercise_type` VARCHAR(64) NOT NULL COMMENT '运动类型',
  `duration_minutes` INT NOT NULL DEFAULT 0 COMMENT '时长分钟',
  `intensity` VARCHAR(32) NOT NULL DEFAULT 'medium' COMMENT '强度：low/medium/high',
  `age_group` VARCHAR(32) NOT NULL DEFAULT 'adult' COMMENT '适用年龄段：child/adult/elder',
  `note` VARCHAR(512) NULL DEFAULT NULL COMMENT '备注',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family_date` (`family_id`, `record_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='运动打卡';

-- ------------------------------------------------------------
-- 综合台账 - 财富记账
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_wealth_record`;
CREATE TABLE `sf_wealth_record` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `member_id` BIGINT UNSIGNED NULL DEFAULT NULL COMMENT '关联成员（可空）',
  `record_date` DATE NOT NULL COMMENT '记账日期',
  `type` VARCHAR(16) NOT NULL COMMENT '类型：income/expense',
  `category` VARCHAR(64) NOT NULL COMMENT '分类',
  `amount` DECIMAL(14,2) NOT NULL COMMENT '金额',
  `title` VARCHAR(128) NOT NULL COMMENT '标题',
  `remark` VARCHAR(512) NULL DEFAULT NULL COMMENT '备注',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family_date` (`family_id`, `record_date`),
  KEY `idx_type` (`type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='财富记账';

-- ------------------------------------------------------------
-- 综合台账 - 人际关系记录
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_relationship_record`;
CREATE TABLE `sf_relationship_record` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `member_id` BIGINT UNSIGNED NOT NULL COMMENT '记录人成员ID',
  `person_name` VARCHAR(64) NOT NULL COMMENT '对方姓名',
  `relation_type` VARCHAR(64) NOT NULL COMMENT '关系类型',
  `event_date` DATE NOT NULL COMMENT '事件日期',
  `content` TEXT NOT NULL COMMENT '互动内容',
  `emotion_tag` VARCHAR(32) NULL DEFAULT NULL COMMENT '情绪标签',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family_date` (`family_id`, `event_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='人际关系记录';

-- ------------------------------------------------------------
-- 综合台账 - 亲子记录
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_parenting_record`;
CREATE TABLE `sf_parenting_record` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `parent_member_id` BIGINT UNSIGNED NOT NULL COMMENT '家长成员ID',
  `child_member_id` BIGINT UNSIGNED NOT NULL COMMENT '孩子成员ID',
  `record_date` DATE NOT NULL COMMENT '记录日期',
  `theme` VARCHAR(128) NOT NULL COMMENT '主题',
  `content` TEXT NOT NULL COMMENT '内容',
  `growth_tag` VARCHAR(64) NULL DEFAULT NULL COMMENT '成长标签',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family_date` (`family_id`, `record_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='亲子记录';

-- ------------------------------------------------------------
-- 综合台账 - 个人学习打卡
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_learning_record`;
CREATE TABLE `sf_learning_record` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `member_id` BIGINT UNSIGNED NOT NULL COMMENT '成员ID',
  `record_date` DATE NOT NULL COMMENT '打卡日期',
  `subject` VARCHAR(128) NOT NULL COMMENT '学习主题',
  `duration_minutes` INT NOT NULL DEFAULT 0 COMMENT '学习分钟',
  `content` TEXT NULL COMMENT '学习内容',
  `reflection` TEXT NULL COMMENT '学习反思',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family_date` (`family_id`, `record_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='个人学习打卡';

-- ------------------------------------------------------------
-- AI 对话会话
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_ai_conversation`;
CREATE TABLE `sf_ai_conversation` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `user_id` BIGINT UNSIGNED NOT NULL COMMENT '发起用户ID',
  `title` VARCHAR(128) NOT NULL DEFAULT '新对话' COMMENT '会话标题',
  `context_summary` TEXT NULL COMMENT '上下文摘要（用于压缩历史）',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '1进行中 0关闭',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family_user` (`family_id`, `user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='AI对话会话';

-- ------------------------------------------------------------
-- AI 对话消息
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_ai_message`;
CREATE TABLE `sf_ai_message` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `conversation_id` BIGINT UNSIGNED NOT NULL COMMENT '会话ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `role` VARCHAR(16) NOT NULL COMMENT '角色：system/user/assistant',
  `content` MEDIUMTEXT NOT NULL COMMENT '消息内容',
  `token_usage` INT NULL DEFAULT 0 COMMENT '估算token消耗',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_conversation` (`conversation_id`),
  KEY `idx_family` (`family_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='AI对话消息';

-- ------------------------------------------------------------
-- AI 每日复盘报告
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_ai_daily_review`;
CREATE TABLE `sf_ai_daily_review` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `review_date` DATE NOT NULL COMMENT '复盘日期',
  `summary` MEDIUMTEXT NOT NULL COMMENT '复盘摘要',
  `suggestions` MEDIUMTEXT NULL COMMENT '改进建议',
  `raw_payload` JSON NULL COMMENT '原始聚合数据快照',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_family_date` (`family_id`, `review_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='AI每日复盘';

-- ------------------------------------------------------------
-- AI 个性化家庭方案
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_ai_family_plan`;
CREATE TABLE `sf_ai_family_plan` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `title` VARCHAR(128) NOT NULL COMMENT '方案标题',
  `plan_type` VARCHAR(64) NOT NULL DEFAULT 'weekly' COMMENT '类型：weekly/monthly/custom',
  `content` MEDIUMTEXT NOT NULL COMMENT '方案正文',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family` (`family_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='AI个性化家庭方案';

-- ------------------------------------------------------------
-- 定时提醒任务（业务表，执行队列由 Redis 辅助）
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_reminder_task`;
CREATE TABLE `sf_reminder_task` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `member_id` BIGINT UNSIGNED NULL DEFAULT NULL COMMENT '目标成员',
  `title` VARCHAR(128) NOT NULL COMMENT '提醒标题',
  `content` VARCHAR(512) NOT NULL COMMENT '提醒内容',
  `cron_expr` VARCHAR(64) NULL DEFAULT NULL COMMENT 'Cron表达式（可选）',
  `remind_at` DATETIME NULL DEFAULT NULL COMMENT '一次性提醒时间',
  `channel` VARCHAR(32) NOT NULL DEFAULT 'in_app' COMMENT '渠道：in_app/email',
  `status` VARCHAR(32) NOT NULL DEFAULT 'active' COMMENT '状态：active/paused/done',
  `last_triggered_at` DATETIME NULL DEFAULT NULL COMMENT '上次触发时间',
  `created_by` BIGINT UNSIGNED NOT NULL COMMENT '创建人用户ID',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME NULL DEFAULT NULL COMMENT '软删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_family_status` (`family_id`, `status`),
  KEY `idx_remind_at` (`remind_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='定时提醒任务';

-- ------------------------------------------------------------
-- 站内消息提醒
-- ------------------------------------------------------------
DROP TABLE IF EXISTS `sf_notification`;
CREATE TABLE `sf_notification` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键ID',
  `family_id` BIGINT UNSIGNED NOT NULL COMMENT '家庭ID',
  `user_id` BIGINT UNSIGNED NOT NULL COMMENT '接收用户ID',
  `title` VARCHAR(128) NOT NULL COMMENT '标题',
  `content` VARCHAR(512) NOT NULL COMMENT '内容',
  `type` VARCHAR(32) NOT NULL DEFAULT 'reminder' COMMENT '类型：reminder/ai_review/system',
  `is_read` TINYINT NOT NULL DEFAULT 0 COMMENT '是否已读',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_read` (`user_id`, `is_read`),
  KEY `idx_family` (`family_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='站内消息提醒';

SET FOREIGN_KEY_CHECKS = 1;

-- ------------------------------------------------------------
-- 演示账号说明（密码需由后端注册接口生成 bcrypt）
-- 建议启动后调用 POST /api/auth/register 创建管理员并建家庭
-- ------------------------------------------------------------
