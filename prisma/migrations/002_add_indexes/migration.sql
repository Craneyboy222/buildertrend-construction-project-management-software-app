/* Indexes migration */
CREATE INDEX idx_projects_status ON Projects(status);
CREATE INDEX idx_tasks_status ON Tasks(status);
CREATE INDEX idx_documents_upload_date ON Documents(upload_date);
CREATE INDEX idx_messages_timestamp ON Messages(timestamp);
CREATE INDEX idx_time_entries_date ON TimeEntries(date);
CREATE INDEX idx_bids_status ON Bids(status);
CREATE INDEX idx_subcontractors_status ON Subcontractors(status);
CREATE INDEX idx_reports_generated_date ON Reports(generated_date);