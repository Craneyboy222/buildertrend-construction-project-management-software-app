/* Constraints migration */
ALTER TABLE Users ADD CONSTRAINT chk_user_role CHECK (role IN ('admin', 'manager', 'user'));
ALTER TABLE Projects ADD CONSTRAINT chk_project_status CHECK (status IN ('planned', 'ongoing', 'completed'));
ALTER TABLE Tasks ADD CONSTRAINT chk_task_status CHECK (status IN ('not started', 'in progress', 'completed'));
ALTER TABLE Bids ADD CONSTRAINT chk_bid_status CHECK (status IN ('pending', 'accepted', 'rejected'));
ALTER TABLE Subcontractors ADD CONSTRAINT chk_subcontractor_status CHECK (status IN ('active', 'inactive'));
ALTER TABLE Reports ADD CONSTRAINT chk_report_type CHECK (type IN ('financial', 'progress', 'summary'));